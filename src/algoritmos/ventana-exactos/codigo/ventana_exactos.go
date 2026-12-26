package main

import "fmt"

// @mostrar
func hasta(xs []int, k int) int { // tramos con k distintos o menos
	dentro := map[int]int{}
	izq, total := 0, 0
	for der, x := range xs {
		dentro[x]++
		for len(dentro) > k {
			dentro[xs[izq]]--
			if dentro[xs[izq]] == 0 {
				delete(dentro, xs[izq]) // sin esto, seguiría contando
			}
			izq++
		}
		total += der - izq + 1 // los que acaban aquí
	}
	return total
}

func justo(xs []int, k int) int {
	return hasta(xs, k) - hasta(xs, k-1) // exactamente k
}
// @fin

func main() {
	fmt.Println(justo([]int{1, 1, 2, 3, 3}, 2))
}
