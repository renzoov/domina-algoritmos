package main

import (
	"fmt"
	"math"
)

// @mostrar
func producto(a, b []float64) (s float64) {
	for i := range a {
		s += a[i] * b[i]
	}
	return
}

func parecido(a, b []float64) float64 { // 1: mismos gustos; 0: nada en común
	return producto(a, b) / math.Sqrt(producto(a, a)*producto(b, b))
}

func recomienda(notas [][]float64, yo int) (int, int) {
	otro, pelicula := -1, -1
	for u := range notas {
		if u != yo && (otro < 0 || parecido(notas[yo], notas[u]) > parecido(notas[yo], notas[otro])) {
			otro = u
		}
	}
	for p, nota := range notas[yo] {
		if nota == 0 && (pelicula < 0 || notas[otro][p] > notas[otro][pelicula]) { // las que no he visto
			pelicula = p
		}
	}
	return otro, pelicula
}
// @fin

func main() {
	notas := [][]float64{{5, 4, 1, 0, 0}, {1, 0, 5, 0, 4}, {5, 5, 0, 3, 1}, {0, 1, 4, 2, 5}}
	otro, pelicula := recomienda(notas, 0)
	fmt.Println(otro, int(parecido(notas[0], notas[otro])*100), pelicula)
}
