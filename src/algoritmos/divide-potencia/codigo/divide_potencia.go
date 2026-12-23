package main

import "fmt"

// @mostrar
func potencia(base, n int) int {
	if n == 0 {
		return 1
	}
	mitad := potencia(base, n/2) // una sola llamada
	if n%2 == 1 {
		return mitad * mitad * base // impar: falta una
	}
	return mitad * mitad
}
// @fin

func main() {
	fmt.Println(potencia(3, 13))
	fmt.Println(potencia(2, 20))
}
