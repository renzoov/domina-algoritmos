// Buscador con autocompletado y corrector: solución.
package main

import (
	"bufio"
	"cmp"
	"fmt"
	"maps"
	"math"
	"os"
	"slices"
	"strconv"
	"strings"
	"time"
)

// @parte normaliza
// El paquete golang.org/x/text quita las tildes de cualquier idioma. Esta tabla no necesita descargar nada
var sinTilde = strings.NewReplacer(
	"á", "a", "à", "a", "â", "a", "ä", "a", "ã", "a", "é", "e", "è", "e", "ê", "e", "ë", "e",
	"í", "i", "ì", "i", "î", "i", "ï", "i", "ó", "o", "ò", "o", "ô", "o", "ö", "o", "õ", "o",
	"ú", "u", "ù", "u", "û", "u", "ü", "u", "ñ", "n", "ç", "c",
)

func palabras(texto string) []string {
	return strings.FieldsFunc(sinTilde.Replace(strings.ToLower(texto)), func(c rune) bool {
		return !('a' <= c && c <= 'z' || '0' <= c && c <= '9') // lo que no es letra ni número separa
	})
}

// @fin

// @parte indice
type Indice struct {
	donde      map[string]map[int]int // palabra -> documento -> veces
	documentos int
}

func nuevoIndice() *Indice { return &Indice{donde: map[string]map[int]int{}} }

func (x *Indice) agrega(numero int, texto string) {
	x.documentos++
	for _, p := range palabras(texto) {
		if x.donde[p] == nil {
			x.donde[p] = map[int]int{}
		}
		x.donde[p][numero]++
	}
}

func (x *Indice) conTodas(consulta string) []int {
	listas := []map[int]int{}
	for _, p := range palabras(consulta) {
		listas = append(listas, x.donde[p])
	}
	if len(listas) == 0 {
		return nil
	}
	slices.SortFunc(listas, func(a, b map[int]int) int { return len(a) - len(b) }) // empieza por la palabra más rara
	sale := []int{}
	for d := range listas[0] {
		falta := slices.ContainsFunc(listas, func(otra map[int]int) bool { return otra[d] == 0 })
		if !falta {
			sale = append(sale, d)
		}
	}
	slices.Sort(sale)
	return sale
}

// @fin

// @parte busca
type Hallado struct{ documento, puntos int }

func busca(x *Indice, consulta string) []Hallado {
	sale := []Hallado{}
	for _, d := range x.conTodas(consulta) {
		total := 0.0
		for _, p := range palabras(consulta) {
			veces := float64(x.donde[p][d])
			rareza := math.Log(1 + float64(x.documentos)/float64(len(x.donde[p])))
			total += veces / (veces + 1) * rareza // repetir ayuda, pero cada vez menos
		}
		sale = append(sale, Hallado{d, int(math.Floor(total*1000 + 0.5))})
	}
	slices.SortFunc(sale, func(a, b Hallado) int { return cmp.Or(b.puntos-a.puntos, a.documento-b.documento) })
	return sale
}

// @fin

// @parte trie
type Nodo struct {
	hijos map[rune]*Nodo
	veces int // cuántas veces acaba aquí una palabra
}

func nuevoNodo() *Nodo { return &Nodo{hijos: map[rune]*Nodo{}} }

type Trie struct{ raiz *Nodo }

func (t *Trie) agrega(palabra string) {
	n := t.raiz
	for _, c := range palabra {
		if n.hijos[c] == nil {
			n.hijos[c] = nuevoNodo()
		}
		n = n.hijos[c]
	}
	n.veces++
}

func (t *Trie) completa(prefijo string, cuantas int) []string {
	n := t.raiz
	for _, c := range prefijo {
		if n = n.hijos[c]; n == nil {
			return nil
		}
	}
	veces := map[string]int{}
	var recorre func(n *Nodo, palabra string)
	recorre = func(n *Nodo, palabra string) {
		if n.veces > 0 {
			veces[palabra] = n.veces
		}
		for c, hijo := range n.hijos {
			recorre(hijo, palabra+string(c))
		}
	}
	recorre(n, prefijo)
	halladas := slices.SortedFunc(maps.Keys(veces), func(a, b string) int { return cmp.Or(veces[b]-veces[a], cmp.Compare(a, b)) })
	return halladas[:min(cuantas, len(halladas))]
}

// @fin

// @parte distancia
// La fila de la tabla al añadir la letra c a la otra palabra
func siguienteFila(fila []int, a []rune, c rune) []int {
	nueva := []int{fila[0] + 1}
	for j, letra := range a {
		cambia := fila[j]
		if letra != c {
			cambia++
		}
		nueva = append(nueva, min(nueva[j]+1, fila[j+1]+1, cambia))
	}
	return nueva
}

func primeraFila(a []rune) []int {
	fila := make([]int, len(a)+1)
	for j := range fila {
		fila[j] = j
	}
	return fila
}

func distancia(a, b string) int {
	letras := []rune(a)
	fila := primeraFila(letras)
	for _, c := range b {
		fila = siguienteFila(fila, letras, c)
	}
	return fila[len(letras)]
}

func corrige(t *Trie, palabra string, tope int) string {
	letras := []rune(palabra)
	lejos, usada, mejor := tope+1, 0, "nada"
	var baja func(n *Nodo, escrita string, fila []int)
	baja = func(n *Nodo, escrita string, fila []int) {
		d := fila[len(letras)]
		// más cerca, más usada, antes en el alfabeto
		if n.veces > 0 && cmp.Or(d-lejos, usada-n.veces, cmp.Compare(escrita, mejor)) < 0 {
			lejos, usada, mejor = d, n.veces, escrita
		}
		if slices.Min(fila) > tope {
			return // ya se ha pasado: esta rama no sirve
		}
		for c, hijo := range n.hijos {
			baja(hijo, escrita+string(c), siguienteFila(fila, letras, c))
		}
	}
	baja(t.raiz, "", primeraFila(letras))
	return mejor
}

// @fin

// @parte bloom
type Bloom struct {
	bits    []bool
	cuantos int
}

func (x *Bloom) sitios(palabra string) []int {
	a, b := 7, 11
	for _, c := range palabra {
		a = (a*31 + int(c)) % 1000003
		b = (b*131 + int(c)) % 999983
	}
	sale := make([]int, x.cuantos)
	for i := range sale {
		sale[i] = (a + i*b) % len(x.bits)
	}
	return sale
}

func (x *Bloom) agrega(palabra string) {
	for _, s := range x.sitios(palabra) {
		x.bits[s] = true
	}
}

func (x *Bloom) quiza(palabra string) bool {
	return !slices.ContainsFunc(x.sitios(palabra), func(s int) bool { return !x.bits[s] })
}

// @fin

// @parte mide
func mide(n int) string {
	silabas, s := strings.Fields("ca sa pe rro ga to lu na ma re mon te rio so la"), 2026
	silaba := func() string {
		s = s * 48271 % 2147483647
		return silabas[s%len(silabas)]
	}
	textos := make([]string, n)
	for i := range textos {
		suyas := make([]string, 20)
		for k := range suyas {
			suyas[k] = silaba() + silaba() + silaba()
		}
		textos[i] = strings.Join(suyas, " ")
	}
	indice, consulta := nuevoIndice(), "casape rrogato"
	t := time.Now()
	for i, x := range textos {
		indice.agrega(i, x)
	}
	prepara := time.Since(t)
	t = time.Now()
	var con, sin []int
	for range 100 {
		con = indice.conTodas(consulta)
	}
	conIndice := time.Since(t) / 100
	t = time.Now()
	for i, x := range textos {
		suyas := strings.Fields(x)
		falta := slices.ContainsFunc(strings.Fields(consulta), func(p string) bool { return !slices.Contains(suyas, p) })
		if !falta {
			sin = append(sin, i)
		}
	}
	sinIndice, iguales := time.Since(t), "DISTINTO"
	if slices.Equal(con, sin) {
		iguales = "igual"
	}
	return fmt.Sprintf("%d encontrados, %s sin indice\npreparar %d ms\nbuscar con indice %d us, sin indice %d us",
		len(con), iguales, prepara.Milliseconds(), conIndice.Microseconds(), sinIndice.Microseconds())
}

// @fin

var (
	indice = nuevoIndice()
	trie   = &Trie{nuevoNodo()}
	bloom  = &Bloom{make([]bool, 1024), 3}
)

// Une lo que haya; si no hay nada, lo dice
func enTexto[T any](xs []T, entre string) string {
	sale := make([]string, len(xs))
	for i, x := range xs {
		sale[i] = strings.Trim(fmt.Sprint(x), "{}")
	}
	return cmp.Or(strings.Join(sale, entre), "nada")
}

func haz(orden string, a []string) string {
	todo := strings.Join(a, " ")
	switch orden {
	case "normaliza":
		return strings.Join(palabras(todo), " ")
	case "doc":
		texto := strings.Join(a[1:], " ")
		indice.agrega(num(a[0]), texto)
		for _, p := range palabras(texto) {
			trie.agrega(p)
			bloom.agrega(p)
		}
		return ""
	case "con":
		return enTexto(indice.conTodas(todo), " ")
	case "busca":
		return enTexto(busca(indice, todo), "\n")
	case "completa":
		return enTexto(trie.completa(a[0], 5), " ")
	case "distancia":
		return strconv.Itoa(distancia(a[0], a[1]))
	case "corrige":
		return corrige(trie, a[0], 2)
	case "quiza":
		if bloom.quiza(a[0]) {
			return "quiza"
		}
		return "no"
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
