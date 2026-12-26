package main

import "fmt"

// @mostrar
func lento(xs []int) int { // prueba todos los trozos: seguro que acierta
	mejor := xs[0]
	for i := range xs {
		suma := 0
		for _, x := range xs[i:] {
			suma += x
			mejor = max(mejor, suma)
		}
	}
	return mejor
}

func rapido(xs []int) int { // el que quieres enviar
	mejor, actual := 0, 0
	for _, x := range xs {
		actual = max(actual+x, 0)
		mejor = max(mejor, actual)
	}
	return mejor
}

func compara(s int) ([]int, int, int) {
	for n := 1; n <= 6; n++ { // primero, casos diminutos
		for range 100 {
			xs := make([]int, n)
			for i := range xs {
				s = s * 48271 % 2147483647
				xs[i] = s%7 - 3
			}
			if lento(xs) != rapido(xs) {
				return xs, lento(xs), rapido(xs)
			}
		}
	}
	return nil, 0, 0
}
// @fin

func main() {
	fmt.Println(compara(2026))
}
