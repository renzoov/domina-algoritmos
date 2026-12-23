package main

import (
	"container/heap"
	"fmt"
	"math"
	"slices"
	"strings"
)

// @mostrar
type par struct{ d, nodo int }
type monticulo []par

func (m monticulo) Len() int           { return len(m) }
func (m monticulo) Less(i, j int) bool { return m[i].d < m[j].d }
func (m monticulo) Swap(i, j int)      { m[i], m[j] = m[j], m[i] }
func (m *monticulo) Push(x any)        { *m = append(*m, x.(par)) }
func (m *monticulo) Pop() any {
	x := (*m)[len(*m)-1]
	*m = (*m)[:len(*m)-1]
	return x
}

func camino(red [][][2]int, a, b int) []int {
	dist, padre := make([]int, len(red)), make([]int, len(red))
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[a] = 0
	m := &monticulo{{0, a}}
	for m.Len() > 0 {
		x := heap.Pop(m).(par)
		if x.d > dist[x.nodo] {
			continue // pareja vieja: ya había algo mejor
		}
		if x.nodo == b {
			break // al salir, su distancia es definitiva
		}
		for _, arista := range red[x.nodo] {
			v, nueva := arista[0], x.d+arista[1]
			if nueva < dist[v] {
				dist[v], padre[v] = nueva, x.nodo
				heap.Push(m, par{nueva, v})
			}
		}
	}
	if dist[b] == math.MaxInt {
		return nil
	}
	pasos := []int{b}
	for b != a {
		b = padre[b]
		pasos = append(pasos, b)
	}
	slices.Reverse(pasos)
	return pasos
}
// @fin

func main() {
	g := [][][2]int{{{1, 7}, {2, 3}}, {{0, 7}, {2, 2}, {3, 4}}, {{0, 3}, {1, 2}, {3, 8}, {4, 9}}, {{1, 4}, {2, 8}, {4, 2}, {5, 5}}, {{2, 9}, {3, 2}, {5, 1}}, {{3, 5}, {4, 1}}}
	fmt.Println(strings.Trim(fmt.Sprint(camino(g, 0, 5)), "[]"))
}
