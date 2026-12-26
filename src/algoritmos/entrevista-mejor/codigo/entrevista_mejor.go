package main

import "fmt"

// @mostrar
func seguidos(xs []int) int {
	hay := map[int]bool{} // mirar si está: O(1)
	for _, x := range xs {
		hay[x] = true
	}
	mejor := 0
	for x := range hay {
		if hay[x-1] {
			continue // no es un comienzo: ya se contará desde antes
		}
		largo := 1
		for hay[x+largo] {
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
