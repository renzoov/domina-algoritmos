package main

import (
	"fmt"
	"strings"
)

// @mostrar
func pareja(numeros []int, objetivo int) []int {
	for i, a := range numeros {
		for _, b := range numeros[i+1:] { // solo hacia la derecha: sin repetir parejas
			if a+b == objetivo {
				return []int{a, b}
			}
		}
	}
	return nil // se probaron todas: no existe
}
// @fin

func main() {
	xs := []int{2, 9, 5, 1, 7, 4}
	fmt.Println(strings.Trim(fmt.Sprint(pareja(xs, 12)), "[]"))
}
