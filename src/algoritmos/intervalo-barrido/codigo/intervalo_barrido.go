package main

import (
	"cmp"
	"fmt"
	"slices"
)

// @mostrar
func masGente(visitas [][2]int) (mejor, cuando int) {
	var cambios [][2]int
	for _, v := range visitas {
		cambios = append(cambios, [2]int{v[0], 1}, [2]int{v[1], -1})
	}
	slices.SortFunc(cambios, func(a, b [2]int) int { // a la misma hora, primero el -1: salen antes
		return cmp.Or(cmp.Compare(a[0], b[0]), cmp.Compare(a[1], b[1]))
	})
	dentro := 0
	for _, c := range cambios {
		dentro += c[1]
		if dentro > mejor {
			mejor, cuando = dentro, c[0]
		}
	}
	return
}
// @fin

func main() {
	fmt.Println(masGente([][2]int{{9, 12}, {10, 11}, {11, 14}, {11, 13}, {13, 15}}))
}
