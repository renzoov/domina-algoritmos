package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func une(ratos [][]int) []string {
	orden := slices.Clone(ratos)
	slices.SortFunc(orden, func(a, b []int) int { return cmp.Compare(a[0], b[0]) }) // por su inicio
	var textos []string
	inicio, fin := orden[0][0], orden[0][1]
	for _, r := range orden[1:] {
		if r[0] <= fin {
			fin = max(fin, r[1]) // se pega al último
			continue
		}
		textos = append(textos, fmt.Sprintf("%d-%d", inicio, fin)) // hay un hueco: rato nuevo
		inicio, fin = r[0], r[1]
	}
	return append(textos, fmt.Sprintf("%d-%d", inicio, fin))
}
// @fin

func main() {
	xs := [][]int{{8, 10}, {1, 3}, {4, 5}, {14, 16}, {2, 6}, {9, 12}}
	fmt.Println(strings.Join(une(xs), " "))
}
