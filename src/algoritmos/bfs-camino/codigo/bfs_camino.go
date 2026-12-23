package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func camino(red [][]int, a, b int) []int {
	padre := make([]int, len(red)) // quién descubrió a cada uno
	for i := range padre {
		padre[i] = -1
	}
	padre[a] = a
	cola := []int{a}
	for i := 0; i < len(cola) && padre[b] == -1; i++ {
		for _, v := range red[cola[i]] {
			if padre[v] == -1 {
				padre[v] = cola[i]
				cola = append(cola, v)
			}
		}
	}
	if padre[b] == -1 {
		return nil // no se puede llegar
	}
	pasos := []int{b}
	for b != a { // del final al principio
		b = padre[b]
		pasos = append(pasos, b)
	}
	slices.Reverse(pasos)
	return pasos
}
// @fin

func main() {
	g := [][]int{{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}}
	fmt.Println(strings.Trim(fmt.Sprint(camino(g, 0, 5)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(camino(g, 5, 6)), "[]"))
}
