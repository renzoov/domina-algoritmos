package main

import (
	"fmt"
	"slices"
)

// @mostrar
func seguidos(xs []int) int {
	mejor := 0
	for _, x := range xs { // cada número puede ser el comienzo
		largo := 1
		for slices.Contains(xs, x+largo) { // ¡esto recorre la lista entera!
			largo++
		}
		mejor = max(mejor, largo)
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(seguidos([]int{8, 3, 20, 5, 4, 6}))
}
