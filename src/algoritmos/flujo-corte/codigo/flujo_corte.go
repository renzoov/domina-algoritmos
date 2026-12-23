package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func corte(cabe [][]int, inicio, fin int) []string {
	resto := make([][]int, len(cabe))
	for i, fila := range cabe {
		resto[i] = slices.Clone(fila)
	}
	var empuja func(nodo int, vistos []bool) bool
	empuja = func(nodo int, vistos []bool) bool { // manda un litro, si hay camino
		vistos[nodo] = true
		if nodo == fin {
			return true
		}
		for v := range resto {
			if resto[nodo][v] > 0 && !vistos[v] && empuja(v, vistos) {
				resto[nodo][v]--
				resto[v][nodo]++
				return true
			}
		}
		return false
	}
	lado := make([]bool, len(cabe))
	for empuja(inicio, lado) {
		lado = make([]bool, len(cabe))
	}
	var cortadas []string // en lado quedan los nodos a los que aún se llega
	for a, fila := range cabe {
		for b, c := range fila {
			if c > 0 && lado[a] && !lado[b] {
				cortadas = append(cortadas, fmt.Sprintf("%d-%d", a, b))
			}
		}
	}
	return cortadas
}
// @fin

func main() {
	g := [][]int{{0, 9, 6, 0, 0, 0}, {0, 0, 3, 5, 0, 0}, {0, 0, 0, 0, 8, 0}, {0, 0, 0, 0, 0, 7}, {0, 0, 0, 2, 0, 7}, {0, 0, 0, 0, 0, 0}}
	fmt.Println(strings.Join(corte(g, 0, 5), " "))
}
