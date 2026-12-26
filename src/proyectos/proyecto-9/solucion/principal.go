// Red social: solución.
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

// @parte red
type Conjunto map[string]bool

// Go recorre los mapas en un orden distinto cada vez: cuando el orden importa, hay que pedirlo
func enOrden[V any](m map[string]V) []string { return slices.Sorted(maps.Keys(m)) }

// Un grafo sin dirección para las amistades y otro dirigido para los seguimientos
type Red struct{ de, sigueA map[string]Conjunto }

func nuevaRed() *Red { return &Red{map[string]Conjunto{}, map[string]Conjunto{}} }

func (r *Red) persona(a string) {
	if r.de[a] == nil {
		r.de[a], r.sigueA[a] = Conjunto{}, Conjunto{}
	}
}

func (r *Red) amigos(a, b string) {
	r.persona(a)
	r.persona(b)
	if a != b { // nadie es amigo de sí mismo
		r.de[a][b] = true
		r.de[b][a] = true
	}
}

func (r *Red) fuera(a, b string) bool {
	estaba := r.de[a][b]
	delete(r.de[a], b)
	delete(r.de[b], a)
	return estaba
}

func (r *Red) sigue(a, b string) {
	r.persona(a)
	r.persona(b)
	if a != b {
		r.sigueA[a][b] = true
	}
}

// @fin

// @parte comunes
// Recorre la lista corta y pregunta en la larga
func comunes(r *Red, a, b string) []string {
	corta, larga, sale := r.de[a], r.de[b], []string{}
	if len(corta) > len(larga) {
		corta, larga = larga, corta
	}
	for x := range corta {
		if larga[x] {
			sale = append(sale, x)
		}
	}
	slices.Sort(sale)
	return sale
}

// @fin

// @parte grados
// Las personas de a hasta b por el camino más corto, o nada
func camino(r *Red, a, b string) []string {
	viene, cola, sale := map[string]string{a: ""}, []string{a}, []string{}
	for i := 0; i < len(cola); i++ {
		if _, llego := viene[b]; llego {
			break
		}
		for _, y := range enOrden(r.de[cola[i]]) {
			if _, visto := viene[y]; !visto {
				viene[y] = cola[i]
				cola = append(cola, y)
			}
		}
	}
	if _, llego := viene[b]; !llego {
		return nil
	}
	for x := b; x != ""; x = viene[x] {
		sale = append(sale, x)
	}
	slices.Reverse(sale)
	return sale
}

// Cuántas personas hay a 0, 1, 2… pasos
func alcance(r *Red, a string) []int {
	vistas, sale := Conjunto{a: true}, []int{}
	for ola := []string{a}; len(ola) > 0; {
		sale = append(sale, len(ola))
		otra := []string{}
		for _, x := range ola {
			for y := range r.de[x] {
				if !vistas[y] {
					vistas[y] = true
					otra = append(otra, y)
				}
			}
		}
		ola = otra
	}
	return sale
}

// @fin

type Puntos struct {
	quien string
	n     int
}

// Las n primeras. Si empatan, por orden alfabético
func primeras(puntos map[string]int, n int) []Puntos {
	sale := []Puntos{}
	for quien, p := range puntos {
		sale = append(sale, Puntos{quien, p})
	}
	slices.SortFunc(sale, func(x, y Puntos) int { return cmp.Or(y.n-x.n, strings.Compare(x.quien, y.quien)) })
	return sale[:min(n, len(sale))]
}

// @parte sugiere
// Amigos de mis amigos, por cuántas amistades tenemos en común
func sugiere(r *Red, a string, n int) []Puntos {
	mias, puntos := r.de[a], map[string]int{}
	for y := range mias {
		for z := range r.de[y] {
			if z != a && !mias[z] {
				puntos[z]++
			}
		}
	}
	return primeras(puntos, n)
}

// @fin

// @parte grupos
func grupos(r *Red) [][]string {
	jefe, juntos := map[string]string{}, map[string][]string{}
	for a := range r.de {
		jefe[a] = a
	}
	busca := func(a string) string {
		for jefe[a] != a {
			jefe[a] = jefe[jefe[a]]
			a = jefe[a]
		}
		return a
	}
	for a, suyas := range r.de {
		for b := range suyas {
			jefe[busca(a)] = busca(b)
		}
	}
	for _, a := range enOrden(r.de) {
		juntos[busca(a)] = append(juntos[busca(a)], a)
	}
	return slices.SortedFunc(maps.Values(juntos), func(x, y []string) int { return cmp.Or(len(y)-len(x), strings.Compare(x[0], y[0])) })
}

// @fin

// @parte puentes
// Un DFS. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino.
// La pila de Go crece sola, así que aquí la recursión no se queda sin sitio
func puentes(r *Red) []string {
	entra, bajo, sale := map[string]int{}, map[string]int{}, []string{}
	var mira func(x, padre string)
	mira = func(x, padre string) {
		entra[x] = len(entra)
		bajo[x] = entra[x]
		for y := range r.de[x] {
			if _, vista := entra[y]; vista {
				if y != padre {
					bajo[x] = min(bajo[x], entra[y])
				}
				continue
			}
			mira(y, x)
			bajo[x] = min(bajo[x], bajo[y])
			if bajo[y] > entra[x] { // de y no se sube más allá: es la única unión
				sale = append(sale, min(x, y)+" "+max(x, y))
			}
		}
	}
	for raiz := range r.de {
		if _, vista := entra[raiz]; !vista {
			mira(raiz, "")
		}
	}
	slices.Sort(sale)
	return sale
}

// @fin

// @parte influyentes
// Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas
func pagerank(r *Red, vueltas int, salta float64) map[string]float64 {
	gente, puntos := enOrden(r.sigueA), map[string]float64{}
	n := float64(len(gente))
	for _, a := range gente {
		puntos[a] = 1 / n
	}
	for range vueltas {
		sueltos, nuevos := 0.0, map[string]float64{} // quien no sigue a nadie, reparte a todas
		for _, a := range gente {
			if len(r.sigueA[a]) == 0 {
				sueltos += puntos[a]
			}
		}
		for _, a := range gente {
			nuevos[a] = salta/n + (1-salta)*sueltos/n
		}
		for _, a := range gente {
			for b := range r.sigueA[a] {
				nuevos[b] += (1 - salta) * puntos[a] / float64(len(r.sigueA[a]))
			}
		}
		puntos = nuevos
	}
	return puntos
}

func influyentes(r *Red, n int) []Puntos {
	puntos := map[string]int{}
	for a, p := range pagerank(r, 50, 0.15) {
		puntos[a] = int(math.Floor(1000*p + 0.5))
	}
	return primeras(puntos, n)
}

// @fin

var semilla int

func dado(tope int) int {
	semilla = semilla * 48271 % 2147483647
	return semilla % tope
}

// @parte azar
// Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal
func distancias(r *Red, gente []string) [][]int {
	d := make([][]int, len(gente))
	for i, a := range gente {
		d[i] = make([]int, len(gente))
		for j, b := range gente {
			if r.de[a][b] {
				d[i][j] = 1
			} else if i != j {
				d[i][j] = 99
			}
		}
	}
	for k := range d {
		for i := range d {
			for j := range d {
				d[i][j] = min(d[i][j], d[i][k]+d[k][j])
			}
		}
	}
	return d
}

func pruebaAzar(n int) string {
	for range n {
		r, cuantas := nuevaRed(), 2+dado(8)
		alguien := func() string { return fmt.Sprintf("p%d", dado(cuantas)) }
		for i := range cuantas {
			r.persona(fmt.Sprintf("p%d", i))
		}
		for range dado(2 * cuantas) {
			r.amigos(alguien(), alguien())
		}
		if mal := revisa(r); mal != "" {
			return fmt.Sprintf("falla %s: %s", mal, strings.Join(amistades(r), ", "))
		}
	}
	return "bien"
}

func amistades(r *Red) []string {
	sale := []string{}
	for a, suyas := range r.de {
		for b := range suyas {
			if a < b {
				sale = append(sale, a+" "+b)
			}
		}
	}
	slices.Sort(sale)
	return sale
}

func revisa(r *Red) string {
	gente, juntos := enOrden(r.de), Conjunto{}
	d := distancias(r, gente)
	for i, a := range gente {
		cuantas, dos, suGrupo := map[int]int{}, map[string]int{}, []string{}
		for j, b := range gente {
			cuantas[d[i][j]]++
			largo := d[i][j] + 1
			if d[i][j] >= 99 {
				largo = 0
			} else {
				suGrupo = append(suGrupo, b)
			}
			if len(camino(r, a, b)) != largo {
				return "grados"
			}
			if d[i][j] == 2 {
				dos[b] = len(comunes(r, a, b))
			}
		}
		for pasos, k := range alcance(r, a) {
			if k != cuantas[pasos] {
				return "alcance"
			}
		}
		if !slices.Equal(sugiere(r, a, 99), primeras(dos, 99)) {
			return "sugiere"
		}
		juntos[strings.Join(suGrupo, " ")] = true
	}
	suyos := []string{}
	for _, g := range grupos(r) {
		suyos = append(suyos, strings.Join(g, " "))
	}
	slices.Sort(suyos)
	if !slices.Equal(suyos, enOrden(juntos)) {
		return "grupos"
	}
	rompen := slices.DeleteFunc(amistades(r), func(par string) bool { return !parte(r, par) })
	if !slices.Equal(puentes(r), rompen) {
		return "puentes"
	}
	return ""
}

// ¿Hay más grupos si se rompe esta amistad?
func parte(r *Red, par string) bool {
	a, b, _ := strings.Cut(par, " ")
	antes := len(grupos(r))
	r.fuera(a, b)
	despues := len(grupos(r))
	r.amigos(a, b)
	return despues > antes
}

// @fin

// @parte mide
func mide(n int) string {
	r, sale := nuevaRed(), []string{}
	for i := range n {
		r.persona(fmt.Sprintf("p%d", i))
	}
	for range 5 * n {
		a, b := dado(n), dado(n)
		r.amigos(fmt.Sprintf("p%d", a), fmt.Sprintf("p%d", b))
		r.sigue(fmt.Sprintf("p%d", a), fmt.Sprintf("p%d", b*b/n)) // los números bajos salen más: son las famosas
	}
	uno := func(nombre string, hace func() any) {
		t := time.Now()
		x := hace()
		sale = append(sale, fmt.Sprintf("%s: %v, %.1f ms", nombre, x, time.Since(t).Seconds()*1000))
	}
	uno("grados", func() any { return fmt.Sprintf("%d pasos", len(camino(r, "p0", "p1"))-1) })
	uno("alcance", func() any { return une(alcance(r, "p0")) })
	uno("sugiere", func() any { return sugiere(r, "p0", 1)[0].n })
	uno("grupos", func() any { return len(grupos(r)) })
	uno("puentes", func() any { return len(puentes(r)) })
	uno("influyentes", func() any { return influyentes(r, 1)[0].quien })
	return strings.Join(sale, "\n")
}

// @fin

var red = nuevaRed()
var nombres = map[string]int{"comunes": 2, "grados": 2, "fuera": 2, "de": 1, "alcance": 1, "sugiere": 1} // cuántas personas tienen que existir

func une(xs []int) string { return strings.Trim(fmt.Sprint(xs), "[]") }

func enLineas(xs []Puntos) string {
	sale := []string{}
	for _, x := range xs {
		sale = append(sale, fmt.Sprintf("%s %d", x.quien, x.n))
	}
	return strings.Join(sale, "\n")
}

func total(g map[string]Conjunto) int {
	n := 0
	for _, x := range g {
		n += len(x)
	}
	return n
}

func carga(archivo string) string {
	datos, err := os.ReadFile(archivo)
	if err != nil {
		panic(err)
	}
	red = nuevaRed()
	for linea := range strings.Lines(string(datos)) {
		if partes := strings.Fields(linea); len(partes) > 0 {
			haz(partes[0], partes[1:])
		}
	}
	return haz("datos", nil)
}

func haz(orden string, a []string) string {
	for i := range nombres[orden] {
		if red.de[a[i]] == nil {
			return "no conozco a " + a[i]
		}
	}
	switch orden {
	case "carga":
		return carga(a[0])
	case "amigos":
		red.amigos(a[0], a[1])
		return ""
	case "fuera":
		if red.fuera(a[0], a[1]) {
			return "si"
		}
		return "no"
	case "sigue":
		red.sigue(a[0], a[1])
		return ""
	case "de":
		return cmp.Or(strings.Join(enOrden(red.de[a[0]]), " "), "nadie")
	case "datos":
		return fmt.Sprintf("%d personas, %d amistades, %d seguimientos", len(red.de), total(red.de)/2, total(red.sigueA))
	case "comunes":
		return cmp.Or(strings.Join(comunes(red, a[0], a[1]), " "), "ninguna")
	case "grados":
		c := camino(red, a[0], a[1])
		if c == nil {
			return "no estan unidos"
		}
		return fmt.Sprintf("%d: %s", len(c)-1, strings.Join(c, " "))
	case "alcance":
		return une(alcance(red, a[0]))
	case "sugiere":
		return cmp.Or(enLineas(sugiere(red, a[0], num(a[1]))), "nadie")
	case "grupos":
		sale := []string{}
		for _, g := range grupos(red) {
			sale = append(sale, fmt.Sprintf("%d: %s", len(g), strings.Join(g, " ")))
		}
		return strings.Join(sale, "\n")
	case "puentes":
		return cmp.Or(strings.Join(puentes(red), "\n"), "ninguno")
	case "influyentes":
		return enLineas(influyentes(red, num(a[0])))
	case "azar":
		semilla = num(a[0])
		return pruebaAzar(num(a[1]))
	case "mide":
		semilla = num(a[0])
		return mide(num(a[1]))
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
