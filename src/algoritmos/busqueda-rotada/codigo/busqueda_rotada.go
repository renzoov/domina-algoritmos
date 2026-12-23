package main

import "fmt"

// @mostrar
func buscar(lista []int, x int) int {
	izq, der := 0, len(lista)-1
	for izq <= der {
		medio := izq + (der-izq)/2
		if lista[medio] == x {
			return medio
		}
		if lista[izq] <= lista[medio] { // izquierda en orden
			if lista[izq] <= x && x < lista[medio] {
				der = medio - 1
			} else {
				izq = medio + 1
			}
		} else { // derecha en orden
			if lista[medio] < x && x <= lista[der] {
				izq = medio + 1
			} else {
				der = medio - 1
			}
		}
	}
	return -1
}
// @fin

func main() {
	lista := []int{30, 40, 50, 60, 5, 10, 20}
	fmt.Println(buscar(lista, 10))
	fmt.Println(buscar(lista, 7))
}
