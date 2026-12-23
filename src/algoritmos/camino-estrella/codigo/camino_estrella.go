package main

import (
	"container/heap"
	"fmt"
)

type par struct{ total, f, c int }
type monticulo []par

func (m monticulo) Len() int           { return len(m) }
func (m monticulo) Less(i, j int) bool { return m[i].total < m[j].total }
func (m monticulo) Swap(i, j int)      { m[i], m[j] = m[j], m[i] }
func (m *monticulo) Push(x any)        { *m = append(*m, x.(par)) }
func (m *monticulo) Pop() any {
	x := (*m)[len(*m)-1]
	*m = (*m)[:len(*m)-1]
	return x
}

// @mostrar
// monticulo es el de la lección 37.3, con parejas {total, fila, columna}
func pasos(mapa []string) int {
	filas, columnas := len(mapa), len(mapa[0])
	pista := func(f, c int) int { return (filas - 1 - f) + (columnas - 1 - c) } // sin muros
	dados := map[[2]int]int{{0, 0}: 0} // pasos dados hasta cada casilla
	m := &monticulo{{pista(0, 0), 0, 0}}
	for m.Len() > 0 {
		p := heap.Pop(m).(par)
		f, c, d := p.f, p.c, dados[[2]int{p.f, p.c}]
		if f == filas-1 && c == columnas-1 {
			return d
		}
		if p.total > d+pista(f, c) {
			continue // pareja vieja
		}
		for _, v := range [][2]int{{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}} {
			x, y := v[0], v[1]
			if x < 0 || x >= filas || y < 0 || y >= columnas || mapa[x][y] == '#' {
				continue
			}
			if antes, visto := dados[v]; !visto || d+1 < antes {
				dados[v] = d + 1
				heap.Push(m, par{d + 1 + pista(x, y), x, y})
			}
		}
	}
	return -1
}
// @fin

func main() {
	m := []string{"..#...", ".#..#.", "...#..", ".#.#..", "...#.."}
	fmt.Println(pasos(m))
}
