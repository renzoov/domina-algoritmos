package main

import "fmt"

// @mostrar
func masCorto(xs []int, meta int) int {
	izq, suma, mejor := 0, 0, len(xs)+1 // imposible: aún no hay ninguno
	for der, x := range xs {
		suma += x
		for suma >= meta { // mientras valga…
			mejor = min(mejor, der-izq+1) // …se apunta…
			suma -= xs[izq]               // …y se intenta más corto
			izq++
		}
	}
	if mejor > len(xs) {
		return 0
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(masCorto([]int{1, 4, 2, 5, 1, 3}, 7))
	fmt.Println(masCorto([]int{1, 4, 2, 5, 1, 3}, 100))
}
