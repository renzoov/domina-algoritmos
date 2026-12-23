package main

import (
	"fmt"
	"math"
	"slices"
)

// @mostrar
func flujoMaximo(cabe [][]int, inicio, fin int) int {
	resto := make([][]int, len(cabe)) // lo que aún cabe en cada sentido
	for i, fila := range cabe {
		resto[i] = slices.Clone(fila)
	}
	var empuja func(nodo, agua int, vistos []bool) int
	empuja = func(nodo, agua int, vistos []bool) int {
		if nodo == fin {
			return agua
		}
		vistos[nodo] = true
		for v, hueco := range resto[nodo] {
			if hueco == 0 || vistos[v] {
				continue
			}
			if pasa := empuja(v, min(agua, hueco), vistos); pasa > 0 {
				resto[nodo][v] -= pasa
				resto[v][nodo] += pasa // se podrá devolver
				return pasa
			}
		}
		return 0
	}
	total := 0
	for {
		pasa := empuja(inicio, math.MaxInt, make([]bool, len(cabe)))
		if pasa == 0 {
			return total
		}
		total += pasa
	}
}
// @fin

func main() {
	g := [][]int{{0, 3, 3, 0}, {0, 0, 3, 3}, {0, 0, 0, 3}, {0, 0, 0, 0}}
	fmt.Println(flujoMaximo(g, 0, 3))
}
