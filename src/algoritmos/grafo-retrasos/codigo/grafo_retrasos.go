package main

import (
	"fmt"
	"math"
	"slices"
)

// @mostrar
func llegaATodos(n int, cables [][3]int, origen int) int {
	const nunca = math.MaxInt / 2
	tiempo := slices.Repeat([]int{nunca}, n)
	tiempo[origen] = 0
	hecho := make([]bool, n)
	for range n {
		u := -1
		for v := range n { // el que antes lo recibe
			if !hecho[v] && (u < 0 || tiempo[v] < tiempo[u]) {
				u = v
			}
		}
		hecho[u] = true
		for _, c := range cables {
			if c[0] == u {
				tiempo[c[1]] = min(tiempo[c[1]], tiempo[u]+c[2])
			}
		}
	}
	if peor := slices.Max(tiempo); peor < nunca {
		return peor
	}
	return -1 // a alguno no le llega
}
// @fin

func main() {
	fmt.Println(llegaATodos(4, [][3]int{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {1, 3, 6}, {2, 3, 1}}, 0))
}
