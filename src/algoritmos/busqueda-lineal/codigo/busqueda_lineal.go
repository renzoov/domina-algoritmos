package main

import "fmt"

// @mostrar
func buscar(lista []int, buscado int) int {
	for i, x := range lista {
		if x == buscado {
			return i
		}
	}
	return -1
}
// @fin

func main() {
	numeros := []int{7, 3, 8, 9, 2, 5}
	fmt.Println(buscar(numeros, 9))
	fmt.Println(buscar(numeros, 6))
}
