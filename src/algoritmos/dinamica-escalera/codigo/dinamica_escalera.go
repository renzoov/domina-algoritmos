package main

import "fmt"

// @mostrar
func escalera(n int, saltos []int) int {
	maneras := make([]int, n+1)
	maneras[0] = 1 // al suelo se llega de una manera
	for i := 1; i <= n; i++ {
		for _, s := range saltos {
			if s <= i {
				maneras[i] += maneras[i-s] // el último salto fue de s
			}
		}
	}
	return maneras[n]
}
// @fin

func main() {
	xs := []int{1, 2}
	ys := []int{1, 2, 3}
	fmt.Println(escalera(8, xs))
	fmt.Println(escalera(8, ys))
}
