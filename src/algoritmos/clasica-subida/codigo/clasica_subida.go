package main

import (
	"fmt"
	"slices"
)

// @mostrar
func subida(xs []int) int {
	d := make([]int, len(xs)) // d[i]: la más larga que acaba justo en i
	mejor := 0
	for i, x := range xs {
		d[i] = 1
		for j := range i {
			if xs[j] < x {
				d[i] = max(d[i], d[j]+1)
			}
		}
		mejor = max(mejor, d[i])
	}
	return mejor
}

func subidaRapida(xs []int) int {
	var finales []int // finales[k]: el menor final de una subida de k + 1
	for _, x := range xs {
		k, _ := slices.BinarySearch(finales, x)
		if k == len(finales) {
			finales = append(finales, x)
		} else {
			finales[k] = x // sustituye
		}
	}
	return len(finales)
}
// @fin

func main() {
	xs := []int{3, 1, 4, 1, 5, 9, 2, 6}
	fmt.Println(subida(xs))
	fmt.Println(subidaRapida(xs))
}
