package main

import "fmt"

// @mostrar
func mejorSuma(xs []int, k int) int {
	suma := 0
	for _, x := range xs[:k] {
		suma += x // la primera ventana, entera
	}
	mejor := suma
	for i := k; i < len(xs); i++ {
		suma += xs[i] - xs[i-k] // entra uno y sale otro
		mejor = max(mejor, suma)
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(mejorSuma([]int{2, 1, 5, 1, 3, 2}, 3))
}
