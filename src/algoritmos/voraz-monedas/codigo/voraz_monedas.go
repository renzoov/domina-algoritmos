package main

import (
	"fmt"
	"strings"
)

// @mostrar
func cambio(monedas []int, falta int) []int { // monedas de mayor a menor
	var devueltas []int
	for _, m := range monedas {
		for falta >= m { // mientras quepa la más grande
			devueltas = append(devueltas, m)
			falta -= m
		}
	}
	return devueltas
}
// @fin

func main() {
	xs := []int{50, 20, 10, 5, 2, 1}
	ys := []int{4, 3, 1}
	fmt.Println(strings.Trim(fmt.Sprint(cambio(xs, 88)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(cambio(ys, 6)), "[]"))
}
