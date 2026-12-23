package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func distancias(red [][][2]int, inicio int) []int {
	dist := make([]int, len(red))
	cerrado := make([]bool, len(red))
	for i := range dist {
		dist[i] = math.MaxInt
	}
	dist[inicio] = 0
	for {
		nodo := -1 // el más cercano sin cerrar
		for x := range red {
			if !cerrado[x] && (nodo < 0 || dist[x] < dist[nodo]) {
				nodo = x
			}
		}
		if nodo < 0 || dist[nodo] == math.MaxInt {
			return dist // no queda a dónde ir
		}
		cerrado[nodo] = true // su distancia ya es definitiva
		for _, a := range red[nodo] {
			v, peso := a[0], a[1]
			dist[v] = min(dist[v], dist[nodo]+peso) // ¿mejora pasando por aquí?
		}
	}
}
// @fin

func main() {
	g := [][][2]int{{{1, 7}, {2, 3}}, {{0, 7}, {2, 2}, {3, 4}}, {{0, 3}, {1, 2}, {3, 8}, {4, 9}}, {{1, 4}, {2, 8}, {4, 2}, {5, 5}}, {{2, 9}, {3, 2}, {5, 1}}, {{3, 5}, {4, 1}}}
	fmt.Println(strings.Trim(fmt.Sprint(distancias(g, 0)), "[]"))
}
