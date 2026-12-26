package main

import "fmt"

// @mostrar
func equilibrado(bits []int) int {
	primera := map[int]int{0: -1} // el balance 0 está antes de empezar
	balance, mejor := 0, 0
	for i, b := range bits {
		balance += 2*b - 1 // uno suma, cero resta
		if antes, esta := primera[balance]; esta {
			mejor = max(mejor, i-antes)
		} else {
			primera[balance] = i // solo la primera vez: así sale más largo
		}
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(equilibrado([]int{1, 0, 1, 1, 1, 0, 0}))
}
