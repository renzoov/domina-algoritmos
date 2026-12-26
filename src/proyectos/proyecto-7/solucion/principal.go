// Laberintos y sudokus: solución.
package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
	"strconv"
	"strings"
)

var semilla int

func azar(tope int) int {
	semilla = semilla * 48271 % 2147483647
	return semilla % tope
}

// @parte laberinto
// Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar
type Laberinto struct {
	filas, columnas int
	pasa            []map[int]bool
	pasos           []string // para la animación
}

func nuevoLaberinto(filas, columnas int) *Laberinto {
	lab := &Laberinto{filas: filas, columnas: columnas, pasa: make([]map[int]bool, filas*columnas)}
	for i := range lab.pasa {
		lab.pasa[i] = map[int]bool{}
	}
	return lab
}

// Arriba, derecha, abajo, izquierda: las que caen dentro
func (l *Laberinto) vecinas(i int) []int {
	f, c, sale := i/l.columnas, i%l.columnas, []int{}
	if f > 0 {
		sale = append(sale, i-l.columnas)
	}
	if c < l.columnas-1 {
		sale = append(sale, i+1)
	}
	if f < l.filas-1 {
		sale = append(sale, i+l.columnas)
	}
	if c > 0 {
		sale = append(sale, i-1)
	}
	return sale
}

func (l *Laberinto) abre(a, b int) {
	l.pasa[a][b] = true
	l.pasa[b][a] = true
	l.pasos = append(l.pasos, fmt.Sprintf("abre %d %d", a, b))
}

func (l *Laberinto) dibuja(camino []int) string {
	sale := []string{"+" + strings.Repeat("---+", l.columnas)}
	for f := range l.filas {
		celdas, suelo := "|", "+"
		for i := f * l.columnas; i < (f+1)*l.columnas; i++ {
			dentro, pared, abajo := "   ", "|", "---+"
			if slices.Contains(camino, i) {
				dentro = " o "
			}
			if l.pasa[i][i+1] {
				pared = " "
			}
			if l.pasa[i][i+l.columnas] {
				abajo = "   +"
			}
			celdas += dentro + pared
			suelo += abajo
		}
		sale = append(sale, celdas, suelo)
	}
	return strings.Join(sale, "\n")
}

// @fin

// @parte dfs
// Cava por donde pueda; si se queda sin salida, retrocede
func conDfs(filas, columnas int) *Laberinto {
	lab, vistas, pila := nuevoLaberinto(filas, columnas), map[int]bool{0: true}, []int{0}
	for len(pila) > 0 {
		i := pila[len(pila)-1]
		libres := slices.DeleteFunc(lab.vecinas(i), func(j int) bool { return vistas[j] })
		if len(libres) == 0 {
			pila = pila[:len(pila)-1]
			continue
		}
		j := libres[azar(len(libres))]
		lab.abre(i, j)
		vistas[j] = true
		pila = append(pila, j)
	}
	return lab
}

// @fin

// @parte kruskal
// Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan
func conKruskal(filas, columnas int) *Laberinto {
	lab, padre, paredes := nuevoLaberinto(filas, columnas), make([]int, filas*columnas), [][2]int{}
	for i := range padre {
		padre[i] = i
		for _, j := range lab.vecinas(i) {
			if j > i {
				paredes = append(paredes, [2]int{i, j})
			}
		}
	}
	for i := len(paredes) - 1; i > 0; i-- {
		j := azar(i + 1)
		paredes[i], paredes[j] = paredes[j], paredes[i]
	}
	jefe := func(i int) int {
		for padre[i] != i {
			padre[i] = padre[padre[i]]
			i = padre[i]
		}
		return i
	}
	for _, p := range paredes {
		if a, b := jefe(p[0]), jefe(p[1]); a != b {
			padre[a] = b
			lab.abre(p[0], p[1])
		}
	}
	return lab
}

// @fin

// @parte bfs
// De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden
func resuelve(lab *Laberinto) (camino, miradas []int) {
	meta, viene, cola, n := len(lab.pasa)-1, map[int]int{0: -1}, []int{0}, 0
	for ; cola[n] != meta; n++ { // la cola no se vacía: basta con avanzar por ella
		i := cola[n]
		for _, j := range lab.vecinas(i) {
			if _, vista := viene[j]; lab.pasa[i][j] && !vista {
				viene[j] = i
				cola = append(cola, j)
			}
		}
	}
	for i := meta; i != -1; i = viene[i] {
		camino = append(camino, i)
	}
	slices.Reverse(camino)
	return camino, cola[:n+1]
}

// @fin

func callejones(lab *Laberinto) int {
	n := 0
	for _, p := range lab.pasa {
		if len(p) == 1 {
			n++
		}
	}
	return n
}

// @parte compara
func compara(n int) string {
	uno := func(nombre string, genera func(filas, columnas int) *Laberinto) string {
		camino, cierres, mira := 0, 0, 0
		for range 20 {
			lab := genera(n, n)
			c, m := resuelve(lab)
			camino += len(c)
			mira += len(m)
			cierres += callejones(lab)
		}
		return fmt.Sprintf("%s: camino %d, callejones %d%%, mira %d", nombre, camino/20, 100*cierres/(20*n*n), mira/20)
	}
	return uno("dfs", conDfs) + "\n" + uno("kruskal", conKruskal)
}

// @fin

// @parte sudoku
type Sudoku struct {
	g       [81]int
	puestos int
	pasos   []string
}

func lee(texto string) *Sudoku {
	s := &Sudoku{}
	for i, c := range texto {
		s.g[i] = num(string(c)) // el punto vale 0
	}
	return s
}

// ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro
func (s *Sudoku) cabe(i, x int) bool {
	f, c := i/9, i%9
	f0, c0 := f-f%3, c-c%3
	for k := range 9 {
		if s.g[f*9+k] == x || s.g[k*9+c] == x || s.g[(f0+k/3)*9+c0+k%3] == x {
			return false
		}
	}
	return true
}

func (s *Sudoku) resuelve(i int) bool {
	for i < 81 && s.g[i] > 0 {
		i++
	}
	if i == 81 {
		return true
	}
	for x := 1; x <= 9; x++ {
		if !s.cabe(i, x) {
			continue
		}
		s.g[i] = x
		s.puestos++
		if s.resuelve(i + 1) {
			return true
		}
		s.g[i] = 0 // vuelta atrás
	}
	return false
}

// @fin

// @parte rapido
// La casilla vacía con menos opciones, o -1 si el tablero está lleno
func (s *Sudoku) masClara() (int, []int) {
	mejor, suyas := -1, []int{}
	for i := range s.g {
		if s.g[i] > 0 {
			continue
		}
		caben := []int{}
		for x := 1; x <= 9; x++ {
			if s.cabe(i, x) {
				caben = append(caben, x)
			}
		}
		if mejor < 0 || len(caben) < len(suyas) {
			mejor, suyas = i, caben
		}
	}
	return mejor, suyas
}

func (s *Sudoku) rapido() bool {
	i, caben := s.masClara()
	if i < 0 {
		return true
	}
	for _, x := range caben { // si no hay ninguna, se vuelve atrás ya
		s.g[i] = x
		s.puestos++
		s.pasos = append(s.pasos, fmt.Sprintf("pon %d %d", i, x))
		if s.rapido() {
			return true
		}
		s.g[i] = 0
		s.pasos = append(s.pasos, fmt.Sprintf("quita %d", i))
	}
	return false
}

// @fin

// @parte soluciones
// Cuántas soluciones hay, sin pasar de tope
func (s *Sudoku) cuenta(tope int) int {
	i, caben := s.masClara()
	if i < 0 {
		return 1
	}
	hay := 0
	for _, x := range caben {
		if hay >= tope {
			break
		}
		s.g[i] = x
		hay += s.cuenta(tope - hay)
		s.g[i] = 0
	}
	return hay
}

// @fin

// ¿Hay ya dos números iguales que se ven?
func (s *Sudoku) choca() bool {
	otro := *s // una copia: el tablero de verdad no se toca
	for i, x := range s.g {
		otro.g[i] = 0
		if x > 0 && !otro.cabe(i, x) {
			return true
		}
		otro.g[i] = x
	}
	return false
}

func (s *Sudoku) dibuja() string {
	sale := ""
	for i, x := range s.g {
		sale += strconv.Itoa(x)
		if i%9 == 8 {
			sale += "\n"
		} else if i%3 == 2 {
			sale += " "
		}
	}
	return strings.TrimSpace(sale)
}

var actual *Laberinto

func genera(cual string, a []string) string {
	semilla = num(a[0])
	if cual == "dfs" {
		actual = conDfs(num(a[1]), num(a[2]))
	} else {
		actual = conKruskal(num(a[1]), num(a[2]))
	}
	return actual.dibuja(nil)
}

func graba(cual string, a []string) string {
	genera(cual, a)
	camino, miradas := resuelve(actual)
	sale := append([]string{fmt.Sprintf("laberinto %s %s", a[1], a[2])}, actual.pasos...)
	for _, i := range miradas {
		sale = append(sale, fmt.Sprintf("mira %d", i))
	}
	return strings.Join(sale, "\n") + "\ncamino " + strings.Trim(fmt.Sprint(camino), "[]")
}

func haz(orden string, a []string) string {
	switch orden {
	case "dfs", "kruskal":
		return genera(orden, a)
	case "datos":
		n := 0
		for _, p := range actual.pasa {
			n += len(p)
		}
		return fmt.Sprintf("pasillos %d, callejones %d", n/2, callejones(actual))
	case "resuelve":
		camino, miradas := resuelve(actual)
		return fmt.Sprintf("camino %d, mira %d\n%s", len(camino), len(miradas), actual.dibuja(camino))
	case "compara":
		semilla = num(a[0])
		return compara(num(a[1]))
	case "sudoku", "rapido":
		s := lee(a[0])
		if s.choca() || orden == "sudoku" && !s.resuelve(0) || orden == "rapido" && !s.rapido() {
			return "sin solucion"
		}
		return fmt.Sprintf("%s\npuestos %d", s.dibuja(), s.puestos)
	case "soluciones":
		s := lee(a[0])
		if s.choca() {
			return "ninguna"
		}
		return []string{"ninguna", "una", "varias"}[s.cuenta(2)]
	case "graba":
		return graba(a[0], a[1:])
	case "graba-sudoku":
		s := lee(a[0])
		s.rapido()
		return strings.Join(append([]string{"sudoku " + a[0]}, s.pasos...), "\n")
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
