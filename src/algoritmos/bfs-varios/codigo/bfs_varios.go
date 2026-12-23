package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func distancias(red [][]int, origenes []int) []int {
	dist := make([]int, len(red))
	for i := range dist {
		dist[i] = -1
	}
	for _, o := range origenes {
		dist[o] = 0 // todos empiezan a distancia 0
	}
	cola := slices.Clone(origenes) // y todos entran en la cola
	for i := 0; i < len(cola); i++ {
		for _, v := range red[cola[i]] {
			if dist[v] == -1 {
				dist[v] = dist[cola[i]] + 1
				cola = append(cola, v)
			}
		}
	}
	return dist
}
// @fin

func main() {
	g := [][]int{{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}}
	o := []int{5, 6}
	fmt.Println(strings.Trim(fmt.Sprint(distancias(g, o)), "[]"))
}
