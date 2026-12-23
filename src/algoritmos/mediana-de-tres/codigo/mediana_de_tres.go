package main

import "fmt"

// @mostrar
// La posición de la mediana entre el primero, el medio y el último
func elegir(lista []int) int {
	a, b, c := 0, len(lista)/2, len(lista)-1
	if lista[a] > lista[b] {
		a, b = b, a
	}
	if lista[b] > lista[c] {
		if lista[c] > lista[a] {
			return c
		}
		return a
	}
	return b
}
// @fin

func main() {
	fmt.Println(elegir([]int{9, 2, 5, 7, 4}))
	fmt.Println(elegir([]int{1, 2, 3, 4, 5}))
}
