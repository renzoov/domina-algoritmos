package main

import (
	"cmp"
	"fmt"
	"math"
	"slices"
)

// @mostrar
func cercanos(puntos [][]int) int { // vienen ordenados por x
	n := len(puntos)
	if n < 2 {
		return math.MaxInt
	}
	linea := puntos[n/2][0]
	mejor := min(cercanos(puntos[:n/2]), cercanos(puntos[n/2:]))
	var franja [][]int
	for _, p := range puntos {
		if (p[0]-linea)*(p[0]-linea) < mejor {
			franja = append(franja, p)
		}
	}
	slices.SortFunc(franja, func(a, b []int) int { return cmp.Compare(a[1], b[1]) }) // de arriba abajo
	for i, a := range franja {
		for _, b := range franja[i+1:] {
			dx, dy := a[0]-b[0], a[1]-b[1]
			if dy*dy >= mejor {
				break // los siguientes están aún más lejos
			}
			mejor = min(mejor, dx*dx+dy*dy)
		}
	}
	return mejor
}
// @fin

func main() {
	p := [][]int{{2, 3}, {5, 14}, {8, 7}, {13, 12}, {18, 4}, {22, 10}, {25, 11}, {29, 3}, {33, 14}, {38, 6}}
	fmt.Println(cercanos(p))
}
