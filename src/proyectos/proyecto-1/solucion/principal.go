// Tu propia librería de estructuras: solución.
package main

import (
	"bufio"
	"container/heap"
	"fmt"
	"maps"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"
)

// @parte arreglo
// En Go, append ya hace esto con un slice. Aquí se hace a mano
type Arreglo[T any] struct {
	casillas []T // la memoria reservada
	n        int // las que se usan
}

func nuevoArreglo[T any]() *Arreglo[T] { return &Arreglo[T]{casillas: make([]T, 4)} }

func (a *Arreglo[T]) agrega(x T) {
	if a.n == len(a.casillas) {
		nuevas := make([]T, 2*a.n)
		for i := range a.n {
			nuevas[i] = a.casillas[i]
		}
		a.casillas = nuevas
	}
	a.casillas[a.n] = x
	a.n++
}

func (a *Arreglo[T]) lee(i int) (T, bool) {
	var nada T
	if i < 0 || i >= a.n {
		return nada, false
	}
	return a.casillas[i], true
}

func (a *Arreglo[T]) quita() (T, bool) {
	x, hay := a.lee(a.n - 1)
	if hay {
		var nada T
		a.n--
		a.casillas[a.n] = nada // que nadie siga sujetando ese dato
	}
	return x, hay
}

// @fin

// @parte lista
type Nodo struct {
	dato           string
	antes, despues *Nodo
}

type Lista struct{ guardia *Nodo } // un nodo sin dato: une el final con el principio

func nuevaLista() *Lista {
	g := &Nodo{}
	g.antes, g.despues = g, g
	return &Lista{g}
}

func entre(a *Nodo, dato string, b *Nodo) {
	n := &Nodo{dato, a, b}
	a.despues, b.antes = n, n
}
func (l *Lista) alInicio(dato string) { entre(l.guardia, dato, l.guardia.despues) }
func (l *Lista) alFinal(dato string)  { entre(l.guardia.antes, dato, l.guardia) }

func (l *Lista) quita(dato string) bool {
	n := l.guardia.despues
	for n != l.guardia && n.dato != dato {
		n = n.despues
	}
	if n == l.guardia {
		return false
	}
	n.antes.despues = n.despues
	n.despues.antes = n.antes
	return true
}

func (l *Lista) datos(alReves bool) []string {
	sale := []string{}
	sigue := func(n *Nodo) *Nodo {
		if alReves {
			return n.antes
		}
		return n.despues
	}
	for n := sigue(l.guardia); n != l.guardia; n = sigue(n) {
		sale = append(sale, n.dato)
	}
	return sale
}

// @fin

// @parte tabla
type Par[V any] struct {
	llave string
	valor V
}

type Tabla[V any] struct {
	cubetas [][]Par[V]
	n       int
}

func nuevaTabla[V any]() *Tabla[V] { return &Tabla[V]{cubetas: make([][]Par[V], 8)} }

// La cubeta que le toca, para poder cambiarla, y su lugar en ella: -1 si no está
func (t *Tabla[V]) busca(llave string) (*[]Par[V], int) {
	var h uint32
	for i := range len(llave) {
		h = h*31 + uint32(llave[i]) // un uint32 da la vuelta solo al pasar de 2^32
	}
	cubeta := &t.cubetas[h%uint32(len(t.cubetas))]
	return cubeta, slices.IndexFunc(*cubeta, func(p Par[V]) bool { return p.llave == llave })
}

func (t *Tabla[V]) pon(llave string, valor V) bool {
	cubeta, i := t.busca(llave)
	if i >= 0 {
		(*cubeta)[i].valor = valor
		return false
	}
	*cubeta = append(*cubeta, Par[V]{llave, valor})
	t.n++
	if 4*t.n > 3*len(t.cubetas) {
		t.crece()
	}
	return true
}

func (t *Tabla[V]) crece() {
	viejas := t.cubetas
	t.cubetas = make([][]Par[V], 2*len(viejas))
	for _, cubeta := range viejas {
		for _, par := range cubeta {
			suya, _ := t.busca(par.llave) // cada llave cambia de sitio
			*suya = append(*suya, par)
		}
	}
}

func (t *Tabla[V]) lee(llave string) (V, bool) {
	cubeta, i := t.busca(llave)
	if i < 0 {
		var nada V
		return nada, false
	}
	return (*cubeta)[i].valor, true
}

func (t *Tabla[V]) borra(llave string) bool {
	cubeta, i := t.busca(llave)
	if i < 0 {
		return false
	}
	ultimo := len(*cubeta) - 1
	(*cubeta)[i] = (*cubeta)[ultimo] // el último ocupa su lugar
	*cubeta = (*cubeta)[:ultimo]
	t.n--
	return true
}

// @fin

// @parte monticulo
type Monticulo struct{ xs []int }

func (m *Monticulo) cambia(i, j int) { m.xs[i], m.xs[j] = m.xs[j], m.xs[i] }

func (m *Monticulo) mete(x int) {
	m.xs = append(m.xs, x)
	for i := len(m.xs) - 1; i > 0 && m.xs[i] < m.xs[(i-1)/2]; i = (i - 1) / 2 { // sube mientras gane a su padre
		m.cambia(i, (i-1)/2)
	}
}

func (m *Monticulo) saca() int {
	menor, ultimo := m.xs[0], len(m.xs)-1
	m.xs[0] = m.xs[ultimo]
	m.xs = m.xs[:ultimo]
	for i := 0; ; { // baja por el hijo menor
		hijo := i
		for _, h := range []int{2*i + 1, 2*i + 2} {
			if h < len(m.xs) && m.xs[h] < m.xs[hijo] {
				hijo = h
			}
		}
		if hijo == i {
			return menor
		}
		m.cambia(i, hijo)
		i = hijo
	}
}

// @fin

// @parte arbol
type Hoja struct {
	x, alto  int
	izq, der *Hoja
}

func alto(n *Hoja) int {
	if n == nil {
		return 0
	}
	return n.alto
}
func mideAlto(n *Hoja) *Hoja {
	n.alto = 1 + max(alto(n.izq), alto(n.der))
	return n
}
func giraDerecha(n *Hoja) *Hoja {
	s := n.izq
	n.izq = s.der
	s.der = mideAlto(n)
	return mideAlto(s)
}
func giraIzquierda(n *Hoja) *Hoja {
	s := n.der
	n.der = s.izq
	s.izq = mideAlto(n)
	return mideAlto(s)
}

func mete(n *Hoja, x int) *Hoja {
	if n == nil {
		return &Hoja{x: x, alto: 1}
	}
	if x < n.x {
		n.izq = mete(n.izq, x)
	} else if x > n.x {
		n.der = mete(n.der, x)
	}
	mideAlto(n)
	if alto(n.izq)-alto(n.der) > 1 {
		if alto(n.izq.der) > alto(n.izq.izq) {
			n.izq = giraIzquierda(n.izq) // en zigzag: primero se endereza
		}
		return giraDerecha(n)
	}
	if alto(n.der)-alto(n.izq) > 1 {
		if alto(n.der.izq) > alto(n.der.der) {
			n.der = giraDerecha(n.der)
		}
		return giraIzquierda(n)
	}
	return n
}

func esta(n *Hoja, x int) bool {
	for n != nil && n.x != x {
		if x < n.x {
			n = n.izq
		} else {
			n = n.der
		}
	}
	return n != nil
}

func enOrden(n *Hoja) []int {
	if n == nil {
		return nil
	}
	return slices.Concat(enOrden(n.izq), []int{n.x}, enOrden(n.der))
}

// @fin

// El montículo que trae Go, container/heap, pide decirle cómo se compara, se cambia, se mete y se saca
type deGo struct{ xs []int }

func (h deGo) Len() int           { return len(h.xs) }
func (h deGo) Less(i, j int) bool { return h.xs[i] < h.xs[j] }
func (h deGo) Swap(i, j int)      { h.xs[i], h.xs[j] = h.xs[j], h.xs[i] }
func (h *deGo) Push(x any)        { h.xs = append(h.xs, x.(int)) }
func (h *deGo) Pop() any {
	x := h.xs[len(h.xs)-1]
	h.xs = h.xs[:len(h.xs)-1]
	return x
}

// @parte azar
func azar(s, n int) string {
	tabla, suya := nuevaTabla[int](), map[string]int{}
	mio, suyo := &Monticulo{}, &deGo{}
	conjunto := map[int]bool{}
	var raiz *Hoja
	for paso := range n {
		s = s * 48271 % 2147483647
		que, x := s%5, s/5%100 // pocas llaves: se repiten y se borran
		k := strconv.Itoa(x)
		switch {
		case que < 2:
			tabla.pon(k, paso)
			suya[k] = paso
			raiz = mete(raiz, x)
			conjunto[x] = true
		case que == 2:
			_, estaba := suya[k]
			delete(suya, k)
			if tabla.borra(k) != estaba {
				return fmt.Sprintf("la tabla falla al borrar en el paso %d", paso)
			}
		case que == 3 || suyo.Len() == 0:
			mio.mete(x)
			heap.Push(suyo, x)
		default:
			if mio.saca() != heap.Pop(suyo) {
				return fmt.Sprintf("el monticulo falla en el paso %d", paso)
			}
		}
		v, hay := tabla.lee(k)
		w, debe := suya[k]
		if v != w || hay != debe || tabla.n != len(suya) {
			return fmt.Sprintf("la tabla falla en el paso %d", paso)
		}
		if esta(raiz, x) != conjunto[x] {
			return fmt.Sprintf("el arbol falla en el paso %d", paso)
		}
	}
	if !slices.Equal(enOrden(raiz), slices.Sorted(maps.Keys(conjunto))) {
		return "el arbol no esta en orden"
	}
	return "bien"
}

// @fin

// @parte mide
func cronometra(hace func()) int64 {
	mejor := time.Hour
	for range 3 { // el mejor de tres: menos ruido
		t := time.Now()
		hace()
		mejor = min(mejor, time.Since(t))
	}
	return mejor.Round(time.Millisecond).Milliseconds()
}

func mide(n int) string {
	mia := cronometra(func() {
		t := nuevaTabla[int]()
		for i := range n {
			t.pon(strconv.Itoa(i), i)
		}
	})
	suya := cronometra(func() {
		t := map[string]int{}
		for i := range n {
			t[strconv.Itoa(i)] = i
		}
	})
	mio := cronometra(func() {
		m := &Monticulo{}
		for i := range n {
			m.mete(i * 48271 % 65537)
		}
		for len(m.xs) > 0 {
			m.saca()
		}
	})
	suyo := cronometra(func() {
		m := &deGo{}
		for i := range n {
			heap.Push(m, i*48271%65537)
		}
		for m.Len() > 0 {
			heap.Pop(m)
		}
	})
	return fmt.Sprintf("tabla: la mia %d ms, la del lenguaje %d ms\nmonticulo: el mio %d ms, el del lenguaje %d ms", mia, suya, mio, suyo)
}

// @fin

var (
	arreglo   = nuevoArreglo[string]()
	lista     = nuevaLista()
	tabla     = nuevaTabla[string]()
	monticulo = &Monticulo{}
	arbol     *Hoja
)

// El texto, o el otro si no hay nada que decir
func o(sale string, hay bool, otro string) string {
	if hay {
		return sale
	}
	return otro
}
func si(x bool) string { return o("si", x, "no") }
func une(xs []int) string {
	return strings.Trim(fmt.Sprint(xs), "[]")
}

func ordenArreglo(que string, xs []string) string {
	switch que {
	case "agrega":
		for _, x := range xs {
			arreglo.agrega(x)
		}
		return fmt.Sprintf("tamano %d capacidad %d", arreglo.n, len(arreglo.casillas))
	case "lee":
		x, hay := arreglo.lee(num(xs[0]))
		return o(x, hay, "fuera")
	case "quita":
		x, hay := arreglo.quita()
		return o(x, hay, "vacio")
	}
	return o(strings.Join(arreglo.casillas[:arreglo.n], " "), arreglo.n > 0, "vacio")
}

func ordenLista(que string, xs []string) string {
	switch que {
	case "inicio":
		lista.alInicio(xs[0])
		return ""
	case "final":
		lista.alFinal(xs[0])
		return ""
	case "quita":
		return si(lista.quita(xs[0]))
	}
	datos := lista.datos(que == "reves")
	return o(strings.Join(datos, " "), len(datos) > 0, "vacia")
}

func ordenTabla(que string, xs []string) string {
	switch que {
	case "pon":
		return o("nueva", tabla.pon(xs[0], xs[1]), "cambiada")
	case "lee":
		x, hay := tabla.lee(xs[0])
		return o(x, hay, "no esta")
	case "borra":
		return si(tabla.borra(xs[0]))
	}
	return fmt.Sprintf("%d de %d", tabla.n, len(tabla.cubetas))
}

func ordenMonticulo(que string, xs []string) string {
	if que == "mete" {
		for _, x := range xs {
			monticulo.mete(num(x))
		}
		return ""
	}
	if len(monticulo.xs) == 0 {
		return "vacio"
	}
	switch que {
	case "muestra":
		return une(monticulo.xs)
	case "mira":
		return strconv.Itoa(monticulo.xs[0])
	}
	return strconv.Itoa(monticulo.saca())
}

func ordenArbol(que string, xs []string) string {
	switch que {
	case "mete":
		for _, x := range xs {
			arbol = mete(arbol, num(x))
		}
		return ""
	case "esta":
		return si(esta(arbol, num(xs[0])))
	case "altura":
		return strconv.Itoa(alto(arbol))
	}
	return une(enOrden(arbol))
}

func haz(orden string, a []string) string {
	switch orden {
	case "arreglo":
		return ordenArreglo(a[0], a[1:])
	case "lista":
		return ordenLista(a[0], a[1:])
	case "tabla":
		return ordenTabla(a[0], a[1:])
	case "monticulo":
		return ordenMonticulo(a[0], a[1:])
	case "arbol":
		return ordenArbol(a[0], a[1:])
	case "azar":
		return azar(num(a[0]), num(a[1]))
	case "mide":
		return mide(num(a[0]))
	}
	return "no conozco esa orden"
}

func num(x string) int {
	n, _ := strconv.Atoi(x)
	return n
}

func main() {
	entra := bufio.NewScanner(os.Stdin)
	entra.Buffer(nil, 1<<24)
	for entra.Scan() {
		partes := strings.Fields(entra.Text())
		if len(partes) == 0 {
			continue
		}
		if sale := haz(partes[0], partes[1:]); sale != "" {
			fmt.Println(sale)
		}
	}
}
