package main

import "fmt"

// @mostrar
func masLargo(xs []int, limite int) int {
	izq, suma, mejor := 0, 0, 0
	for der, x := range xs {
		suma += x // entra uno por la derecha
		for suma > limite {
			suma -= xs[izq] // mientras no valga, sale uno por la izquierda
			izq++
		}
		mejor = max(mejor, der-izq+1) // aquí la ventana siempre vale
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(masLargo([]int{3, 1, 2, 1, 4, 1, 1}, 7))
}
