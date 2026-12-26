// Rutas en el mapa de tu ciudad: solución.
package main

import (
	"bufio"
	"cmp"
	"container/heap"
	"fmt"
	"math"
	"os"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"time"
)

type Punto struct{ lat, lon float64 }

// @parte metros
// Metros en línea recta sobre la esfera entre dos puntos
func metros(a, b Punto) float64 {
	const r = math.Pi / 180
	lat, lon := math.Sin((b.lat-a.lat)*r/2), math.Sin((b.lon-a.lon)*r/2)
	h := lat*lat + math.Cos(a.lat*r)*math.Cos(b.lat*r)*lon*lon
	return 2 * 6371000 * math.Asin(math.Sqrt(h))
}

// @fin

// @parte carga
type Calle struct {
	nombre    string
	ids       []int
	unSentido bool
}

var paraCoches = strings.Fields("motorway trunk primary secondary tertiary unclassified residential living_street service")
var datos = regexp.MustCompile(`(\w+)="([^"]*)"`)

func leeOsm(archivo string) (map[int]Punto, []Calle) {
	texto, err := os.ReadFile(archivo)
	if err != nil {
		panic(err)
	}
	puntos, calles := map[int]Punto{}, []Calle{}
	var ids []int
	var marcas map[string]string
	for linea := range strings.Lines(string(texto)) {
		linea = strings.TrimSpace(linea)
		dato := map[string]string{}
		for _, m := range datos.FindAllStringSubmatch(linea, -1) {
			dato[m[1]] = m[2]
		}
		switch {
		case strings.HasPrefix(linea, "<node "):
			puntos[num(dato["id"])] = Punto{decimal(dato["lat"]), decimal(dato["lon"])}
		case strings.HasPrefix(linea, "<way "): // empieza otra: se olvida la anterior
			ids, marcas = nil, map[string]string{}
		case strings.HasPrefix(linea, "<nd "):
			ids = append(ids, num(dato["ref"]))
		case strings.HasPrefix(linea, "<tag ") && marcas != nil:
			marcas[dato["k"]] = dato["v"]
		case strings.HasPrefix(linea, "</way>") && slices.Contains(paraCoches, strings.TrimSuffix(marcas["highway"], "_link")):
			calles = append(calles, Calle{cmp.Or(marcas["name"], "sin nombre"), ids, marcas["oneway"] == "yes"})
		}
	}
	return puntos, calles
}

func decimal(x string) float64 {
	n, _ := strconv.ParseFloat(x, 64)
	return n
}

// @fin

// @parte grafo
type Tramo struct {
	a, m  int
	calle string
}

type Mapa struct {
	tramos map[int][]Tramo // cruce -> a dónde se llega
	puntos map[int]Punto
	calles []Calle
}

func nuevoMapa(puntos map[int]Punto, calles []Calle) *Mapa {
	mapa := &Mapa{map[int][]Tramo{}, map[int]Punto{}, calles}
	for _, c := range calles {
		for k := 1; k < len(c.ids); k++ {
			a, b := c.ids[k-1], c.ids[k]
			m := int(math.Ceil(metros(puntos[a], puntos[b])))
			mapa.tramos[a] = append(mapa.tramos[a], Tramo{b, m, c.nombre})
			if mapa.tramos[b] == nil {
				mapa.tramos[b] = []Tramo{} // aunque no salga nadie, el cruce existe
			}
			if !c.unSentido {
				mapa.tramos[b] = append(mapa.tramos[b], Tramo{a, m, c.nombre})
			}
		}
	}
	for i := range mapa.tramos {
		mapa.puntos[i] = puntos[i] // los que no son de una calle, fuera
	}
	return mapa
}

func (mapa *Mapa) cerca(p Punto) (int, float64) {
	cruce, mejor := 0, math.Inf(1)
	for i, q := range mapa.puntos {
		if m := metros(p, q); m < mejor || m == mejor && i < cruce {
			cruce, mejor = i, m
		}
	}
	return cruce, mejor
}

// @fin

// Montículo de parejas {prioridad, cruce}, con lo que pide container/heap
type Cola [][2]int

func (c Cola) Len() int           { return len(c) }
func (c Cola) Less(i, j int) bool { return slices.Compare(c[i][:], c[j][:]) < 0 }
func (c Cola) Swap(i, j int)      { c[i], c[j] = c[j], c[i] }
func (c *Cola) Push(x any)        { *c = append(*c, x.([2]int)) }
func (c *Cola) Pop() any {
	x := (*c)[len(*c)-1]
	*c = (*c)[:len(*c)-1]
	return x
}

// @parte dijkstra
type Ruta struct {
	metros, mira int
	camino       []int
	calles       []string
}

type Paso struct {
	antes int
	calle string
}

func sinFalta(int) int { return 0 }

// El camino más corto de a hasta b. Con sinFalta es Dijkstra; con los metros en línea recta, A*
func busca(mapa *Mapa, a, b int, falta func(int) int) *Ruta {
	llevo, viene, listos := map[int]int{a: 0}, map[int]Paso{}, map[int]bool{}
	cola := &Cola{{falta(a), a}}
	for cola.Len() > 0 {
		i := heap.Pop(cola).([2]int)[1]
		if listos[i] {
			continue // una copia vieja, con más metros
		}
		listos[i] = true
		if i == b {
			break
		}
		for _, t := range mapa.tramos[i] {
			total := llevo[i] + t.m
			if ya, hay := llevo[t.a]; hay && ya <= total {
				continue
			}
			llevo[t.a] = total
			viene[t.a] = Paso{i, t.calle}
			heap.Push(cola, [2]int{total + falta(t.a), t.a})
		}
	}
	if !listos[b] {
		return nil
	}
	ruta := &Ruta{metros: llevo[b], mira: len(listos), camino: []int{b}}
	for i := b; i != a; { // de vuelta, siguiendo de dónde se vino
		paso := viene[i]
		i = paso.antes
		ruta.camino = append(ruta.camino, i)
		if n := len(ruta.calles); n == 0 || ruta.calles[n-1] != paso.calle {
			ruta.calles = append(ruta.calles, paso.calle)
		}
	}
	slices.Reverse(ruta.camino)
	slices.Reverse(ruta.calles)
	return ruta
}

// @fin

// @parte a
func rapida(mapa *Mapa, a, b int) *Ruta {
	return busca(mapa, a, b, func(i int) int { return int(metros(mapa.puntos[i], mapa.puntos[b])) })
}

// @fin

// @parte compara
// n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido
func ciudad(s, n int) (*Mapa, [][2]int) {
	azar := func(tope int) int {
		s = s * 48271 % 2147483647
		return s % tope
	}
	puntos, calles, pares := map[int]Punto{}, []Calle{}, [][2]int{}
	for i := range n * n {
		lat := float64(i/n)*0.001 + float64(azar(400))/1e6
		puntos[i] = Punto{lat, float64(i%n)*0.001 + float64(azar(400))/1e6}
	}
	for i := range n * n {
		if i%n < n-1 && azar(10) > 0 {
			calles = append(calles, Calle{"fila", []int{i, i + 1}, false})
		}
		if i < n*n-n && azar(10) > 0 {
			calles = append(calles, Calle{"columna", []int{i, i + n}, false})
		}
	}
	for range 50 {
		a := azar(n * n)
		pares = append(pares, [2]int{a, azar(n * n)})
	}
	return nuevoMapa(puntos, calles), pares
}

func compara(s, n int) (string, float64, float64) {
	mapa, pares := ciudad(s, n)
	pares = slices.DeleteFunc(pares, func(p [2]int) bool { return mapa.tramos[p[0]] == nil || mapa.tramos[p[1]] == nil })
	mide := func(metodo func(a, b int) *Ruta) (metros []int, media int, ms float64) {
		t, hay := time.Now(), 0
		for _, p := range pares {
			if r := metodo(p[0], p[1]); r != nil {
				metros = append(metros, r.metros)
				media += r.mira
				hay++
			}
		}
		return metros, media / hay, time.Since(t).Seconds() * 1000 / float64(len(pares))
	}
	d, mediaD, msD := mide(func(a, b int) *Ruta { return busca(mapa, a, b, sinFalta) })
	r, mediaR, msR := mide(func(a, b int) *Ruta { return rapida(mapa, a, b) })
	iguales := "DISTINTO"
	if slices.Equal(d, r) {
		iguales = "mismos metros"
	}
	return fmt.Sprintf("dijkstra mira %d, a* mira %d, %s", mediaD, mediaR, iguales), msD, msR
}

// @fin

// @parte svg
func svg(mapa *Mapa, a, b int) string {
	sur, norte, oeste, este, suma := math.Inf(1), math.Inf(-1), math.Inf(1), math.Inf(-1), 0.0
	for _, p := range mapa.puntos {
		sur, norte = min(sur, p.lat), max(norte, p.lat)
		oeste, este = min(oeste, p.lon), max(este, p.lon)
		suma += p.lat
	}
	encoge := math.Cos(suma / float64(len(mapa.puntos)) * math.Pi / 180) // un grado de longitud mide menos lejos del ecuador
	escala := 560 / max((este-oeste)*encoge, norte-sur)
	linea := func(ids []int, color string, ancho int) string {
		xy := []string{}
		for _, i := range ids {
			p := mapa.puntos[i]
			xy = append(xy, fmt.Sprintf("%.0f,%.0f", 20+(p.lon-oeste)*encoge*escala, 20+(norte-p.lat)*escala))
		}
		return fmt.Sprintf(`<polyline points="%s" fill="none" stroke="%s" stroke-width="%d"/>`, strings.Join(xy, " "), color, ancho)
	}
	sale := []string{`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">`}
	for _, c := range mapa.calles {
		sale = append(sale, linea(c.ids, "#8a83a0", 3))
	}
	if ruta := busca(mapa, a, b, sinFalta); ruta != nil {
		sale = append(sale, linea(ruta.camino, "#b6ff00", 7))
	}
	return strings.Join(append(sale, "</svg>"), "\n")
}

// @fin

var mapa *Mapa

func cuenta(r *Ruta) string {
	if r == nil {
		return "no hay ruta"
	}
	return fmt.Sprintf("%d m, mira %d\n%s\n%s", r.metros, r.mira, strings.Trim(fmt.Sprint(r.camino), "[]"), strings.Join(r.calles, ", "))
}

func vecinos(a int) string {
	tramos, sale := slices.Clone(mapa.tramos[a]), []string{}
	slices.SortFunc(tramos, func(x, y Tramo) int { return x.a - y.a })
	for _, t := range tramos {
		sale = append(sale, fmt.Sprintf("%d %d m %s", t.a, t.m, t.calle))
	}
	return cmp.Or(strings.Join(sale, "\n"), "ninguno")
}

func haz(orden string, a []string) string {
	switch orden {
	case "carga":
		mapa = nuevoMapa(leeOsm(a[0]))
		return fmt.Sprintf("%d calles", len(mapa.calles))
	case "metros":
		return fmt.Sprintf("%.0f", math.Ceil(metros(mapa.puntos[num(a[0])], mapa.puntos[num(a[1])])))
	case "vecinos":
		return vecinos(num(a[0]))
	case "estado":
		n := 0
		for _, t := range mapa.tramos {
			n += len(t)
		}
		return fmt.Sprintf("%d cruces, %d tramos", len(mapa.tramos), n)
	case "cerca":
		i, m := mapa.cerca(Punto{decimal(a[0]), decimal(a[1])})
		return fmt.Sprintf("%d a %.0f m", i, math.Ceil(m))
	case "ruta":
		return cuenta(busca(mapa, num(a[0]), num(a[1]), sinFalta))
	case "rapida":
		return cuenta(rapida(mapa, num(a[0]), num(a[1])))
	case "compara":
		sale, _, _ := compara(num(a[0]), num(a[1]))
		return sale
	case "mide":
		sale, d, r := compara(num(a[0]), num(a[1]))
		return fmt.Sprintf("%s\ndijkstra %.2f ms, a* %.2f ms por ruta", sale, d, r)
	case "svg":
		return svg(mapa, num(a[0]), num(a[1]))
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
