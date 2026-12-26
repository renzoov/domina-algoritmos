// Visualizador de ordenamientos: solución.
package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
	"strconv"
	"strings"
)

// @parte dibuja
func dibuja(xs []int) string {
	ancho := 0
	for _, x := range xs {
		ancho = max(ancho, len(strconv.Itoa(x)))
	}
	fila := func(pinta func(x int) string) string {
		sale := make([]string, len(xs))
		for i, x := range xs {
			sale[i] = fmt.Sprintf("%*s", ancho, pinta(x))
		}
		return strings.TrimRight(strings.Join(sale, " "), " ")
	}
	filas := []string{}
	for alto := slices.Max(xs); alto > 0; alto-- { // de arriba abajo
		filas = append(filas, fila(func(x int) string {
			if x >= alto {
				return "#"
			}
			return " "
		}))
	}
	return strings.Join(append(filas, fila(strconv.Itoa)), "\n")
}

// @fin

// @parte registro
// Un arreglo que apunta todo lo que le hacen
type Registro struct {
	xs                     []int
	pasos                  []string
	comparaciones, cambios int
}

func (r *Registro) menor(i, j int) bool {
	r.comparaciones++
	r.pasos = append(r.pasos, fmt.Sprintf("compara %d %d", i, j))
	return r.xs[i] < r.xs[j]
}

func (r *Registro) cambia(i, j int) {
	r.cambios++
	r.pasos = append(r.pasos, fmt.Sprintf("cambia %d %d", i, j))
	r.xs[i], r.xs[j] = r.xs[j], r.xs[i]
}

func (r *Registro) pon(i, x int) {
	r.cambios++
	r.pasos = append(r.pasos, fmt.Sprintf("pon %d %d", i, x))
	r.xs[i] = x
}

func (r *Registro) totales() string {
	return fmt.Sprintf("comparaciones %d cambios %d", r.comparaciones, r.cambios)
}

// @fin

// @parte sencillos
func burbuja(r *Registro) {
	for fin := len(r.xs) - 1; fin > 0; fin-- {
		hubo := false
		for i := range fin {
			if r.menor(i+1, i) {
				r.cambia(i, i+1)
				hubo = true
			}
		}
		if !hubo {
			return // una pasada sin cambios: ya está
		}
	}
}

func seleccion(r *Registro) {
	for i := 0; i < len(r.xs)-1; i++ {
		m := i
		for j := i + 1; j < len(r.xs); j++ {
			if r.menor(j, m) {
				m = j
			}
		}
		if m != i {
			r.cambia(i, m)
		}
	}
}

func insercion(r *Registro) { conSalto(r, 1) }

func conSalto(r *Registro, salto int) {
	for i := salto; i < len(r.xs); i++ {
		for j := i; j >= salto && r.menor(j, j-salto); j -= salto {
			r.cambia(j-salto, j)
		}
	}
}

func shell(r *Registro) {
	for salto := len(r.xs) / 2; salto > 0; salto /= 2 {
		conSalto(r, salto)
	}
}

// @fin

// @parte rapidos
func mezcla(r *Registro, a, b int) {
	if b-a < 2 {
		return
	}
	m := (a + b) / 2
	mezcla(r, a, m)
	mezcla(r, m, b)
	sale := []int{}
	i, j := a, m
	for i < m && j < b {
		if r.menor(j, i) {
			sale = append(sale, r.xs[j])
			j++
		} else { // si empatan, el de la izquierda: estable
			sale = append(sale, r.xs[i])
			i++
		}
	}
	sale = slices.Concat(sale, r.xs[i:m], r.xs[j:b])
	for k, x := range sale {
		r.pon(a+k, x)
	}
}

func rapido(r *Registro, a, b int) {
	if a >= b {
		return
	}
	r.cambia((a+b)/2, b) // el pivote, al final
	frontera := a
	for i := a; i < b; i++ {
		if r.menor(i, b) {
			if i != frontera {
				r.cambia(i, frontera)
			}
			frontera++
		}
	}
	r.cambia(frontera, b)
	rapido(r, a, frontera-1)
	rapido(r, frontera+1, b)
}

func baja(r *Registro, i, n int) {
	for 2*i+1 < n {
		h := 2*i + 1
		if h+1 < n && r.menor(h, h+1) {
			h++ // el hijo mayor
		}
		if !r.menor(i, h) {
			return
		}
		r.cambia(i, h)
		i = h
	}
}

func monticulo(r *Registro) {
	n := len(r.xs)
	for i := n/2 - 1; i >= 0; i-- {
		baja(r, i, n)
	}
	for fin := n - 1; fin > 0; fin-- {
		r.cambia(0, fin)
		baja(r, 0, fin)
	}
}

// @fin

var siete = []struct {
	nombre string
	ordena func(*Registro)
}{
	{"burbuja", burbuja}, {"seleccion", seleccion}, {"insercion", insercion}, {"shell", shell},
	{"mezcla", func(r *Registro) { mezcla(r, 0, len(r.xs)) }},
	{"rapido", func(r *Registro) { rapido(r, 0, len(r.xs)-1) }},
	{"monticulo", monticulo},
}

// @parte ordena
func ordena(nombre string, xs []int) *Registro {
	r := &Registro{xs: slices.Clone(xs)}
	for _, x := range siete {
		if x.nombre == nombre {
			x.ordena(r)
		}
	}
	return r
}

func ordenOrdena(nombre string, xs []int) string {
	r := ordena(nombre, xs)
	return fmt.Sprintf("datos %s\n%s\nfinal %s\n%s", une(xs), strings.Join(r.pasos, "\n"), une(r.xs), r.totales())
}

// @fin

// @parte datos
func datos(tipo string, s, n int) []int {
	azar := func(tope int) int {
		s = s * 48271 % 2147483647
		return s % tope
	}
	xs := make([]int, n)
	for i := range xs {
		switch tipo {
		case "azar":
			xs[i] = azar(n) + 1
		case "iguales":
			xs[i] = azar(3) + 1
		case "reves":
			xs[i] = n - i
		default:
			xs[i] = i + 1
		}
	}
	if tipo == "casi" {
		for range n/20 + 1 { // casi ordenados: unos pocos vecinos cambiados
			i := azar(n - 1)
			xs[i], xs[i+1] = xs[i+1], xs[i]
		}
	}
	return xs
}

func compara(tipo string, s, n int) string {
	xs, sale := datos(tipo, s, n), []string{}
	for _, x := range siete {
		sale = append(sale, x.nombre+" "+ordena(x.nombre, xs).totales())
	}
	return strings.Join(sale, "\n")
}

// @fin

func une(xs []int) string { return strings.Trim(fmt.Sprint(xs), "[]") }
func numeros(xs []string) []int {
	sale := make([]int, len(xs))
	for i, x := range xs {
		sale[i] = num(x)
	}
	return sale
}

func haz(orden string, a []string) string {
	switch orden {
	case "dibuja":
		return dibuja(numeros(a))
	case "ordena":
		return ordenOrdena(a[0], numeros(a[1:]))
	case "cuenta":
		return ordena(a[0], numeros(a[1:])).totales()
	case "datos":
		return une(datos(a[0], num(a[1]), num(a[2])))
	case "compara":
		return compara(a[0], num(a[1]), num(a[2]))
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
