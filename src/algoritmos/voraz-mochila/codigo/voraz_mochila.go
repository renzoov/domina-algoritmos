package main

import (
	"cmp"
	"fmt"
	"slices"
)

// @mostrar
func llena(sacos [][]int, caben int) int { // cada saco: {valor, kilos}
	orden := slices.Clone(sacos)
	slices.SortFunc(orden, func(a, b []int) int { return cmp.Compare(b[0]*a[1], a[0]*b[1]) }) // más valor por kilo
	total := 0
	for _, s := range orden {
		lleva := min(s[1], caben)     // entero, o el trozo que quepa
		total += s[0] * lleva / s[1] // aquí sale exacto
		caben -= lleva
	}
	return total
}
// @fin

func main() {
	xs := [][]int{{50, 5}, {40, 2}, {18, 6}, {60, 4}}
	fmt.Println(llena(xs, 10))
}
