package main

import (
	"fmt"
	"slices"
)

// @mostrar
func porVector(m [][]int, v []int) []int { // solo n × n pasos
	sale := make([]int, len(m))
	for f, fila := range m {
		for c, a := range fila {
			sale[f] += a * v[c]
		}
	}
	return sale
}

func pareceBien(a, b, c [][]int, pruebas int) bool { // ¿a × b = c?
	semilla := 2026
	for range pruebas {
		r := make([]int, len(c))
		for i := range r {
			semilla = semilla * 48271 % 2147483647
			r[i] = semilla / 1000 % 2 // un 0 o un 1 al azar
		}
		if !slices.Equal(porVector(a, porVector(b, r)), porVector(c, r)) {
			return false // seguro que está mal
		}
	}
	return true // casi seguro que está bien
}
// @fin

func main() {
	a, b := [][]int{{1, 2, 0}, {3, 1, 4}, {0, 5, 2}}, [][]int{{2, 1, 3}, {0, 4, 1}, {1, 2, 2}}
	bien, mal := [][]int{{2, 9, 5}, {10, 15, 18}, {2, 24, 9}}, [][]int{{2, 9, 5}, {10, 15, 18}, {2, 24, 8}}
	di := map[bool]string{true: "si", false: "no"}
	fmt.Println(di[pareceBien(a, b, bien, 20)], di[pareceBien(a, b, mal, 20)])
}
