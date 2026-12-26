// Planificador de tareas: solución.
package main

import (
	"bufio"
	"cmp"
	"fmt"
	"maps"
	"os"
	"slices"
	"strconv"
	"strings"
)

// Montículo con su propio orden: el del proyecto 1
type Monticulo[T any] struct {
	xs    []T
	antes func(a, b T) bool
}

func (m *Monticulo[T]) mete(x T) {
	m.xs = append(m.xs, x)
	for i := len(m.xs) - 1; i > 0 && m.antes(m.xs[i], m.xs[(i-1)/2]); i = (i - 1) / 2 {
		m.xs[i], m.xs[(i-1)/2] = m.xs[(i-1)/2], m.xs[i]
	}
}

func (m *Monticulo[T]) saca() T {
	primero, n := m.xs[0], len(m.xs)-1
	m.xs[0] = m.xs[n]
	m.xs = m.xs[:n]
	for i, h := 0, 1; h < n; h = 2*i + 1 {
		if h+1 < n && m.antes(m.xs[h+1], m.xs[h]) {
			h++
		}
		if !m.antes(m.xs[h], m.xs[i]) {
			break
		}
		m.xs[i], m.xs[h] = m.xs[h], m.xs[i]
		i = h
	}
	return primero
}

// @parte tareas
type Plan struct {
	horas map[string]int
	antes map[string][]string // tarea -> las que van antes
}

func nuevoPlan() *Plan { return &Plan{map[string]int{}, map[string][]string{}} }

func (p *Plan) tarea(nombre string, horas int, antes []string) {
	p.horas[nombre] = horas
	p.antes[nombre] = slices.Compact(slices.Sorted(slices.Values(antes))) // sin repetir
}

func (p *Plan) falta() []string {
	sale := map[string]bool{}
	for _, xs := range p.antes {
		for _, a := range xs {
			if _, esta := p.horas[a]; !esta {
				sale[a] = true
			}
		}
	}
	return slices.Sorted(maps.Keys(sale))
}

// Lo mismo al revés: a quién desbloquea cada una
func (p *Plan) despues() map[string][]string {
	sale := map[string][]string{}
	for t, xs := range p.antes {
		for _, a := range xs {
			sale[a] = append(sale[a], t)
		}
	}
	return sale
}

// @fin

// @parte orden
// Kahn, con un montículo para que los empates salgan por orden alfabético
func orden(p *Plan) []string {
	faltan, despues, sale := map[string]int{}, p.despues(), []string{}
	listas := &Monticulo[string]{antes: func(a, b string) bool { return a < b }}
	for t, xs := range p.antes {
		if faltan[t] = len(xs); len(xs) == 0 {
			listas.mete(t)
		}
	}
	for len(listas.xs) > 0 {
		t := listas.saca()
		sale = append(sale, t)
		for _, s := range despues[t] {
			if faltan[s]--; faltan[s] == 0 {
				listas.mete(s)
			}
		}
	}
	return sale // si faltan tareas, hay un círculo
}

func tandas(p *Plan) [][]string {
	numero, sale := map[string]int{}, [][]string{}
	for _, t := range orden(p) {
		for _, a := range p.antes[t] {
			numero[t] = max(numero[t], numero[a]+1)
		}
		if numero[t] == len(sale) {
			sale = append(sale, nil)
		}
		sale[numero[t]] = append(sale[numero[t]], t)
	}
	for _, tanda := range sale {
		slices.Sort(tanda)
	}
	return sale
}

// @fin

// @parte circulo
// Un círculo, empezando por su primera tarea en orden alfabético, o nada
func circulo(p *Plan) []string {
	hechas, atascadas := orden(p), []string{}
	for _, t := range slices.Sorted(maps.Keys(p.horas)) {
		if !slices.Contains(hechas, t) {
			atascadas = append(atascadas, t)
		}
	}
	if len(atascadas) == 0 {
		return nil
	}
	camino, t := []string{}, atascadas[0]
	for !slices.Contains(camino, t) { // una atascada siempre espera a otra atascada
		camino = append(camino, t)
		k := slices.IndexFunc(p.antes[t], func(a string) bool { return slices.Contains(atascadas, a) })
		t = p.antes[t][k] // están en orden: es la primera
	}
	giro := camino[slices.Index(camino, t):]
	k := slices.Index(giro, slices.Min(giro))
	return slices.Concat(giro[k:], giro[:k])
}

// @fin

// @parte critica
// Lo antes que puede empezar cada una, lo más tarde que debe, y el total
func tiempos(p *Plan) (pronto, tarde map[string]int, total int) {
	pasos, despues := orden(p), p.despues()
	pronto, tarde = map[string]int{}, map[string]int{}
	for _, t := range pasos {
		for _, a := range p.antes[t] {
			pronto[t] = max(pronto[t], pronto[a]+p.horas[a])
		}
		total = max(total, pronto[t]+p.horas[t])
	}
	for _, t := range slices.Backward(pasos) {
		limite := total
		for _, s := range despues[t] {
			limite = min(limite, tarde[s])
		}
		tarde[t] = limite - p.horas[t]
	}
	return pronto, tarde, total
}

// Una cadena de tareas sin holgura, del principio al final
func critica(p *Plan) ([]string, int) {
	pronto, tarde, total := tiempos(p)
	cadena, hora := []string{}, 0
	for _, t := range orden(p) {
		if pronto[t] != tarde[t] || pronto[t] != hora {
			continue
		}
		if n := len(cadena); n > 0 && !slices.Contains(p.antes[t], cadena[n-1]) {
			continue
		}
		cadena = append(cadena, t)
		hora += p.horas[t]
	}
	return cadena, total
}

// @fin

// @parte reparte
type Turno struct {
	hora, quien int
	tarea       string
}

// Cuando alguien queda libre, coge la tarea lista más urgente
func reparte(p *Plan, personas int) ([]Turno, int) {
	_, tarde, _ := tiempos(p)
	faltan, despues := map[string]int{}, p.despues()
	// urgente = la que antes tiene que empezar; si empatan, por orden alfabético
	listas := &Monticulo[string]{antes: func(a, b string) bool { return cmp.Or(tarde[a]-tarde[b], strings.Compare(a, b)) < 0 }}
	libres := &Monticulo[int]{antes: func(a, b int) bool { return a < b }}
	haciendo := &Monticulo[Turno]{antes: func(a, b Turno) bool { return a.hora < b.hora }} // aquí, hora es cuando acaban
	for t, xs := range p.antes {
		if faltan[t] = len(xs); len(xs) == 0 {
			listas.mete(t)
		}
	}
	for quien := range personas {
		libres.mete(quien + 1)
	}
	turnos, hora := []Turno{}, 0
	for len(listas.xs) > 0 || len(haciendo.xs) > 0 {
		for len(listas.xs) > 0 && len(libres.xs) > 0 {
			t, quien := listas.saca(), libres.saca()
			turnos = append(turnos, Turno{hora, quien, t})
			haciendo.mete(Turno{hora + p.horas[t], quien, t})
		}
		hora = haciendo.xs[0].hora // salta a la próxima que acaba
		for len(haciendo.xs) > 0 && haciendo.xs[0].hora == hora {
			acaba := haciendo.saca()
			libres.mete(acaba.quien)
			for _, s := range despues[acaba.tarea] {
				if faltan[s]--; faltan[s] == 0 {
					listas.mete(s)
				}
			}
		}
	}
	return turnos, hora
}

// @fin

// @parte huecos
type Rato struct{ desde, hasta int }

// Une los que se pisan o se tocan
func junta(ratos []Rato) []Rato {
	sale := []Rato{}
	for _, r := range slices.SortedFunc(slices.Values(ratos), func(x, y Rato) int { return x.desde - y.desde }) {
		if u := len(sale) - 1; u >= 0 && r.desde <= sale[u].hasta {
			sale[u].hasta = max(sale[u].hasta, r.hasta)
		} else {
			sale = append(sale, r)
		}
	}
	return sale
}

func huecos(ocupado []Rato, desde, hasta int) []Rato {
	sale := []Rato{}
	for _, r := range junta(ocupado) {
		if r.desde > desde && desde < hasta {
			sale = append(sale, Rato{desde, min(r.desde, hasta)})
		}
		desde = max(desde, r.hasta)
	}
	if desde < hasta {
		sale = append(sale, Rato{desde, hasta})
	}
	return sale
}

// @fin

// @parte calendario
// De horas de trabajo a horas del calendario: se saltan los ratos ocupados
func alReloj(ocupado []Rato, hora int, acaba bool) int {
	for _, r := range junta(ocupado) {
		if hora < r.desde || acaba && hora == r.desde {
			break // lo que acaba justo al empezar un rato ocupado, acaba ahí
		}
		hora += r.hasta - r.desde
	}
	return hora
}

// @fin

var semilla int

func dado(tope int) int {
	semilla = semilla * 48271 % 2147483647
	return semilla % tope
}

// @parte azar
func pruebaAzar(n int) string {
	for range n {
		p, cuantas := nuevoPlan(), 1+dado(6)
		for i := range cuantas { // casi siempre se mira atrás; a veces, a cualquiera
			tope := i
			if dado(8) == 0 {
				tope = cuantas
			}
			horas, antes := 1+dado(9), []string{}
			for range dado(3) {
				if tope > 0 {
					antes = append(antes, fmt.Sprintf("t%d", dado(tope)))
				}
			}
			p.tarea(fmt.Sprintf("t%d", i), horas, antes)
		}
		if mal := revisa(p); mal != "" {
			return fmt.Sprintf("falla %s: %v %v", mal, p.horas, p.antes)
		}
	}
	return "bien"
}

// ¿Va cada tarea detrás de las que necesita?
func vale(p *Plan, pasos []string) bool {
	for i, t := range pasos {
		for _, a := range p.antes[t] {
			if !slices.Contains(pasos[:i], a) {
				return false
			}
		}
	}
	return true
}

// ¿Hay algún orden que valga? Los prueba todos
func sePuede(p *Plan, puestas, quedan []string) bool {
	if len(quedan) == 0 {
		return vale(p, puestas)
	}
	for i, t := range quedan {
		if sePuede(p, append(slices.Clone(puestas), t), slices.Delete(slices.Clone(quedan), i, i+1)) {
			return true
		}
	}
	return false
}

func revisa(p *Plan) string {
	pasos, giro, trabajo := orden(p), circulo(p), 0
	posible := sePuede(p, nil, slices.Sorted(maps.Keys(p.horas)))
	if posible != (len(pasos) == len(p.horas)) || !vale(p, pasos) {
		return "orden"
	}
	if posible != (len(giro) == 0) {
		return "circulo"
	}
	for i, t := range giro {
		if !slices.Contains(p.antes[t], giro[(i+1)%len(giro)]) {
			return "circulo"
		}
	}
	if !posible {
		return ""
	}
	for _, h := range p.horas {
		trabajo += h
	}
	cadena, total := critica(p)
	suma := 0
	for _, t := range cadena {
		suma += p.horas[t]
	}
	if _, fin := reparte(p, len(p.horas)); suma != total || fin != total {
		return "critica"
	}
	if !revisaReparto(p, total, trabajo) {
		return "reparte"
	}
	return revisaReloj()
}

func revisaReparto(p *Plan, total, trabajo int) bool {
	turnos, fin := reparte(p, 2)
	_, sola := reparte(p, 1)
	empieza := map[string]int{}
	for _, t := range turnos {
		empieza[t.tarea] = t.hora
	}
	for _, t := range turnos {
		juntas := 0
		for otra, hora := range empieza {
			if hora <= t.hora && t.hora < hora+p.horas[otra] {
				juntas++
			}
		}
		tarde := slices.ContainsFunc(p.antes[t.tarea], func(a string) bool { return empieza[a]+p.horas[a] > t.hora })
		if juntas > 2 || tarde {
			return false
		}
	}
	return sola == trabajo && fin >= total && 2*fin >= trabajo && fin <= trabajo
}

func revisaReloj() string {
	ocupado, libres, sale := []Rato{}, []int{}, []int{}
	for range dado(5) {
		a := dado(20)
		ocupado = append(ocupado, Rato{a, a + 1 + dado(5)})
	}
	for h := range 24 {
		if !slices.ContainsFunc(ocupado, func(r Rato) bool { return r.desde <= h && h < r.hasta }) {
			libres = append(libres, h)
		}
	}
	for _, r := range huecos(ocupado, 0, 24) {
		for h := r.desde; h < r.hasta; h++ {
			sale = append(sale, h)
		}
	}
	if !slices.Equal(sale, libres) {
		return "huecos"
	}
	for i, h := range libres {
		if alReloj(ocupado, i, false) != h {
			return "calendario"
		}
	}
	return ""
}

// @fin

var plan = nuevoPlan()
var ocupado []Rato

func enTurnos(personas int, reloj func(hora int, acaba bool) int) string {
	turnos, fin := reparte(plan, personas)
	sale := []string{}
	for _, t := range turnos {
		sale = append(sale, fmt.Sprintf("%d-%d persona %d: %s", reloj(t.hora, false), reloj(t.hora+plan.horas[t.tarea], true), t.quien, t.tarea))
	}
	return strings.Join(append(sale, fmt.Sprintf("acaba en %d", reloj(fin, true))), "\n")
}

func carga(archivo string) string {
	datos, err := os.ReadFile(archivo)
	if err != nil {
		panic(err)
	}
	plan, ocupado = nuevoPlan(), nil
	for linea := range strings.Lines(string(datos)) {
		if partes := strings.Fields(linea); len(partes) > 0 {
			haz(partes[0], partes[1:])
		}
	}
	total := 0
	for _, h := range plan.horas {
		total += h
	}
	return fmt.Sprintf("%d tareas, %d horas", len(plan.horas), total)
}

func haz(cual string, a []string) string {
	switch cual {
	case "carga":
		return carga(a[0])
	case "tarea":
		plan.tarea(a[0], num(a[1]), a[2:])
		return ""
	case "falta":
		return cmp.Or(strings.Join(plan.falta(), " "), "nada")
	case "ocupado":
		ocupado = append(ocupado, Rato{num(a[0]), num(a[1])})
		return ""
	case "huecos":
		sale := []string{}
		for _, r := range huecos(ocupado, num(a[0]), num(a[1])) {
			sale = append(sale, fmt.Sprintf("%d-%d", r.desde, r.hasta))
		}
		return cmp.Or(strings.Join(sale, "\n"), "ninguno")
	case "azar":
		semilla = num(a[0])
		return pruebaAzar(num(a[1]))
	}
	// Antes de calcular nada, comprueba que el plan se pueda hacer
	if falta := plan.falta(); len(falta) > 0 {
		return "falta definir: " + strings.Join(falta, " ")
	}
	if giro := circulo(plan); len(giro) > 0 {
		return "circulo: " + strings.Join(append(giro, giro[0]), " <- ")
	}
	switch cual {
	case "circulo":
		return "ninguno"
	case "orden":
		return strings.Join(orden(plan), " ")
	case "tandas":
		sale := []string{}
		for _, t := range tandas(plan) {
			sale = append(sale, strings.Join(t, " "))
		}
		return strings.Join(sale, "\n")
	case "critica":
		cadena, total := critica(plan)
		return fmt.Sprintf("%d horas: %s", total, strings.Join(cadena, " "))
	case "holgura":
		pronto, tarde, _ := tiempos(plan)
		sale := []string{}
		for _, t := range orden(plan) {
			sale = append(sale, fmt.Sprintf("%s %d %d sobra %d", t, pronto[t], tarde[t], tarde[t]-pronto[t]))
		}
		return strings.Join(sale, "\n")
	case "reparte":
		return enTurnos(num(a[0]), func(hora int, _ bool) int { return hora })
	case "calendario":
		return enTurnos(num(a[0]), func(hora int, acaba bool) int { return alReloj(ocupado, hora, acaba) })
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
