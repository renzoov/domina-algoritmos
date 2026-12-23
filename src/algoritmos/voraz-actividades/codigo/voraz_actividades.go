package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func elige(charlas [][]int) []string {
	orden := slices.Clone(charlas)
	slices.SortFunc(orden, func(a, b []int) int { return cmp.Compare(a[1], b[1]) }) // la que antes acaba
	var elegidas []string
	libre := 0 // desde cuándo estás libre
	for _, c := range orden {
		if c[0] >= libre {
			elegidas = append(elegidas, fmt.Sprintf("%d-%d", c[0], c[1]))
			libre = c[1]
		}
	}
	return elegidas
}
// @fin

func main() {
	xs := [][]int{{0, 6}, {1, 4}, {4, 8}, {7, 9}, {5, 11}, {8, 12}}
	fmt.Println(strings.Join(elige(xs), " "))
}
