// Comparador de textos como el de Git: solución.
package main

import (
	"bufio"
	"fmt"
	"os"
	"regexp"
	"slices"
	"strconv"
	"strings"
	"time"
)

// @parte comun
// t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final
func tabla(a, b []string) [][]int {
	t := make([][]int, len(a)+1)
	for i := range t {
		t[i] = make([]int, len(b)+1)
	}
	for i := len(a) - 1; i >= 0; i-- {
		for j := len(b) - 1; j >= 0; j-- {
			if a[i] == b[j] {
				t[i][j] = t[i+1][j+1] + 1
			} else {
				t[i][j] = max(t[i+1][j], t[i][j+1])
			}
		}
	}
	return t
}

func comun(a, b []string) []string {
	t, sale := tabla(a, b), []string{}
	for i, j := 0, 0; i < len(a) && j < len(b); {
		switch {
		case a[i] == b[j]:
			sale = append(sale, a[i])
			i++
			j++
		case t[i+1][j] >= t[i][j+1]:
			i++
		default:
			j++
		}
	}
	return sale
}

// @fin

type Renglon struct {
	que   byte // '=', '-' o '+'
	linea string
}

// @parte myers
// ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?
func baja(v []int, k, d, o int) bool { return k == -d || k != d && v[k-1+o] < v[k+1+o] }

// El guion más corto y cuántos pasos dio
func myers(a, b []string) ([]Renglon, int) {
	n, m, pasos := len(a), len(b), 0
	o := n + m + 1 // la diagonal k se guarda en la casilla k + o
	v, fotos := make([]int, 2*o+1), [][]int{}
	for d := 0; ; d++ {
		fotos = append(fotos, slices.Clone(v[o-d-1:o+d+2])) // hasta dónde se llegaba con d - 1 cambios
		for k := -d; k <= d; k += 2 {
			x := v[k-1+o] + 1
			if baja(v, k, d, o) {
				x = v[k+1+o]
			}
			for x < n && x-k < m && a[x] == b[x-k] { // las líneas iguales salen gratis
				x++
				pasos++
			}
			v[k+o] = x
			pasos++
			if x >= n && x-k >= m {
				return vuelve(a, b, fotos), pasos
			}
		}
	}
}

// Del final al principio, deshaciendo cada paso con las fotos
func vuelve(a, b []string, fotos [][]int) []Renglon {
	sale, x, y := []Renglon{}, len(a), len(b)
	for d, v := range slices.Backward(fotos) {
		k := x - y
		antes := k - 1
		if baja(v, k, d, d+1) {
			antes = k + 1
		}
		px := v[antes+d+1]
		py := px - antes
		for x > px && y > py && x > 0 && y > 0 {
			x--
			y--
			sale = append(sale, Renglon{'=', a[x]})
		}
		if d == 0 {
			break
		}
		if x == px {
			sale = append(sale, Renglon{'+', b[py]})
		} else {
			sale = append(sale, Renglon{'-', a[px]})
		}
		x, y = px, py
	}
	slices.Reverse(sale)
	return sale
}

// @fin

// @parte diff
type Trozo struct {
	va, na, vb, nb int
	renglones      []string
}

// Cuántos renglones no son de ese tipo
func cuenta(guion []Renglon, fuera byte) int {
	n := 0
	for _, r := range guion {
		if r.que != fuera {
			n++
		}
	}
	return n
}

// Parte el guion en trozos con cambios
func trozos(guion []Renglon, contexto int) []Trozo {
	grupos, sale := [][2]int{}, []Trozo{}
	for i, r := range guion {
		if r.que == '=' {
			continue
		}
		if u := len(grupos) - 1; u >= 0 && i-grupos[u][1] <= 2*contexto+1 {
			grupos[u][1] = i // dos cambios cercanos comparten trozo
		} else {
			grupos = append(grupos, [2]int{i, i})
		}
	}
	for _, g := range grupos {
		desde, hasta := max(0, g[0]-contexto), min(len(guion), g[1]+contexto+1)
		antes, dentro := guion[:desde], guion[desde:hasta]
		t := Trozo{va: cuenta(antes, '+'), na: cuenta(dentro, '+'), vb: cuenta(antes, '-'), nb: cuenta(dentro, '-')}
		t.va += min(1, t.na) // se cuenta desde 1; si no hay ninguna, se queda en la de antes
		t.vb += min(1, t.nb)
		for _, r := range dentro {
			t.renglones = append(t.renglones, strings.Replace(string(rune(r.que)), "=", " ", 1)+r.linea)
		}
		sale = append(sale, t)
	}
	return sale
}

func escribeDiff(ts []Trozo) string {
	if len(ts) == 0 {
		return "sin cambios"
	}
	sale := []string{"--- viejo", "+++ nuevo"}
	for _, t := range ts {
		sale = append(sale, fmt.Sprintf("@@ -%d,%d +%d,%d @@", t.va, t.na, t.vb, t.nb))
		sale = append(sale, t.renglones...)
	}
	return strings.Join(sale, "\n")
}

// @fin

// @parte palabras
func palabras(vieja, nueva string) string {
	guion, _ := myers(strings.Fields(vieja), strings.Fields(nueva))
	grupos, sale := []Renglon{}, []string{}
	for _, r := range guion {
		if u := len(grupos) - 1; u >= 0 && grupos[u].que == r.que {
			grupos[u].linea += " " + r.linea // palabras seguidas del mismo tipo, juntas
		} else {
			grupos = append(grupos, r)
		}
	}
	forma := map[byte]string{'=': "%s", '-': "[-%s-]", '+': "{+%s+}"}
	for _, g := range grupos {
		sale = append(sale, fmt.Sprintf(forma[g.que], g.linea))
	}
	return strings.Join(sale, " ")
}

// @fin

// @parte aplica
var cabeza = regexp.MustCompile(`^@@ -(\d+),(\d+) \+(\d+),(\d+) @@`)

func leeParche(lineas []string) []Trozo {
	ts := []Trozo{}
	for _, linea := range lineas {
		if m := cabeza.FindStringSubmatch(linea); m != nil {
			ts = append(ts, Trozo{va: num(m[1]), na: num(m[2]), vb: num(m[3]), nb: num(m[4])})
		} else if len(ts) > 0 { // las dos primeras líneas son los nombres
			t := &ts[len(ts)-1]
			t.renglones = append(t.renglones, linea)
		}
	}
	return ts
}

func alReves(ts []Trozo) []Trozo {
	gira, sale := strings.NewReplacer("+", "-", "-", "+"), []Trozo{}
	for _, t := range ts {
		otro := Trozo{va: t.vb, na: t.nb, vb: t.va, nb: t.na}
		for _, r := range t.renglones {
			otro.renglones = append(otro.renglones, gira.Replace(r[:1])+r[1:])
		}
		sale = append(sale, otro)
	}
	return sale
}

// Los renglones de un trozo que no son de ese tipo, sin su primera letra
func (t Trozo) sin(fuera byte) []string {
	sale := []string{}
	for _, r := range t.renglones {
		if r[0] != fuera {
			sale = append(sale, r[1:])
		}
	}
	return sale
}

// Las líneas nuevas y los avisos. Si un trozo no encaja, sin líneas y con el motivo
func aplica(lineas []string, ts []Trozo) (sale, avisos []string, bien bool) {
	usadas, movido := 0, 0
	for i, t := range ts {
		busca, espera, lejos := t.sin('+'), t.va-min(1, t.na)+movido, 0
		encaja := func(p int) bool {
			return p >= usadas && p+t.na <= len(lineas) && slices.Equal(lineas[p:p+len(busca)], busca)
		}
		for lejos <= len(lineas) && !encaja(espera-lejos) && !encaja(espera+lejos) {
			lejos++
		}
		if lejos > len(lineas) {
			return nil, []string{fmt.Sprintf("el trozo %d no encaja", i+1)}, false
		}
		donde := espera + lejos
		if encaja(espera - lejos) {
			donde = espera - lejos
		}
		if lejos > 0 {
			avisos = append(avisos, fmt.Sprintf("trozo %d movido %d", i+1, donde-espera))
		}
		movido += donde - espera
		sale = slices.Concat(sale, lineas[usadas:donde], t.sin('-'))
		usadas = donde + t.na
	}
	return append(sale, lineas[usadas:]...), avisos, true
}

// @fin

// @parte azar
func azar(s, n int) string {
	dado := func(tope int) int {
		s = s * 48271 % 2147483647
		return s % tope
	}
	texto := func() []string {
		sale := make([]string, dado(12))
		for i := range sale {
			sale[i] = strconv.Itoa(dado(3))
		}
		return sale
	}
	da := func(lineas []string, ts []Trozo, quiero []string) bool {
		sale, avisos, _ := aplica(lineas, ts)
		return len(avisos) == 0 && slices.Equal(sale, quiero)
	}
	for vez := range n {
		a, b := texto(), texto()
		guion, _ := myers(a, b)
		ts, mal := leeParche(strings.Split(escribeDiff(trozos(guion, vez%4)), "\n")), ""
		switch {
		case cuenta(guion, '=') != len(a)+len(b)-2*len(comun(a, b)):
			mal = "minimo"
		case !da(a, ts, b):
			mal = "aplica"
		case !da(b, alReves(ts), a):
			mal = "deshace"
		}
		if mal != "" {
			return fmt.Sprintf("falla %s: %s | %s", mal, strings.Join(a, " "), strings.Join(b, " "))
		}
	}
	return "bien"
}

// @fin

// @parte compara
func textos(s, n, c int) ([]string, []string) {
	dado := func(tope int) int {
		s = s * 48271 % 2147483647
		return s % tope
	}
	a := make([]string, n)
	for i := range a {
		a[i] = fmt.Sprintf("linea %d", dado(1000))
	}
	b := slices.Clone(a)
	for i := range c {
		b[dado(n)] = fmt.Sprintf("cambio %d", i)
	}
	return a, b
}

func compara(s, n, c int, tiempos bool) string {
	a, b := textos(s, n, c)
	t := time.Now()
	tabla(a, b)
	t1 := time.Since(t)
	t = time.Now()
	guion, pasos := myers(a, b)
	t2 := time.Since(t)
	sale := fmt.Sprintf("tabla %d casillas, myers %d pasos, %d cambios", n*n, pasos, cuenta(guion, '='))
	if tiempos {
		sale += fmt.Sprintf("\ntabla %.1f ms, myers %.1f ms", t1.Seconds()*1000, t2.Seconds()*1000)
	}
	return sale
}

// @fin

func lee(archivo string) []string {
	datos, err := os.ReadFile(archivo)
	if err != nil {
		panic(err)
	}
	return strings.Split(strings.TrimSuffix(strings.ReplaceAll(string(datos), "\r\n", "\n"), "\n"), "\n")
}
func escribe(archivo string, lineas []string) {
	if err := os.WriteFile(archivo, []byte(strings.Join(lineas, "\n")+"\n"), 0o644); err != nil {
		panic(err)
	}
}

var viejo, nuevo []string

func conParche(archivo, destino string, ts []Trozo) string {
	sale, avisos, bien := aplica(lee(archivo), ts)
	if !bien {
		return avisos[0]
	}
	escribe(destino, sale)
	return strings.Join(append([]string{fmt.Sprintf("trozos aplicados: %d", len(ts))}, avisos...), "\n")
}

func haz(orden string, a []string) string {
	todo := strings.Join(a, " ")
	switch orden {
	case "viejo":
		viejo = append(viejo, todo)
		return ""
	case "nuevo":
		nuevo = append(nuevo, todo)
		return ""
	case "limpia":
		viejo, nuevo = nil, nil
		return ""
	case "comun":
		c := comun(viejo, nuevo)
		return strings.Join(append([]string{strconv.Itoa(len(c))}, c...), "\n")
	case "myers":
		guion, _ := myers(viejo, nuevo)
		sale := fmt.Sprintf("%d cambios\n", cuenta(guion, '='))
		for _, r := range guion {
			sale += string(rune(r.que))
		}
		return strings.TrimSpace(sale)
	case "diff":
		guion, _ := myers(viejo, nuevo)
		return escribeDiff(trozos(guion, num(a[0])))
	case "palabras":
		vieja, nueva, _ := strings.Cut(todo, "|")
		return palabras(vieja, nueva)
	case "crea":
		guion, _ := myers(lee(a[0]), lee(a[1]))
		ts := trozos(guion, 3)
		escribe(a[2], []string{escribeDiff(ts)})
		return fmt.Sprintf("trozos: %d", len(ts))
	case "aplica":
		return conParche(a[0], a[2], leeParche(lee(a[1])))
	case "deshace":
		return conParche(a[0], a[2], alReves(leeParche(lee(a[1]))))
	case "iguales":
		if slices.Equal(lee(a[0]), lee(a[1])) {
			return "si"
		}
		return "no"
	case "compara", "mide":
		return compara(num(a[0]), num(a[1]), num(a[2]), orden == "mide")
	case "azar":
		return azar(num(a[0]), num(a[1]))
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
