package main

import (
	"fmt"
	"math"
	"slices"
	"strings"
)

// @mostrar
func lenta(xs []int) int { // la mayor suma de dos: prueba todas las parejas
	mejor := math.MinInt
	for i, a := range xs {
		for _, b := range xs[:i] {
			mejor = max(mejor, a+b)
		}
	}
	return mejor
}

func rapida(xs []int) int { // se queda con los dos mayores. Tiene un fallo
	primero, segundo := 0, 0
	for _, x := range xs {
		if x > primero {
			primero, segundo = x, primero
		} else if x > segundo {
			segundo = x
		}
	}
	return primero + segundo
}

func buscaFallo() []int {
	for a := -1; a <= 2; a++ { // todos los casos pequeños
		for b := -1; b <= 2; b++ {
			for _, xs := range [][]int{{a, b}, {a, b, 0}, {a, b, 1}} {
				if lenta(xs) != rapida(xs) {
					return slices.Clone(xs)
				}
			}
		}
	}
	return nil
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(buscaFallo()), "[]"))
}
