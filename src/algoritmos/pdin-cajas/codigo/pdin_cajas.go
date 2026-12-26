package main

import (
	"cmp"
	"fmt"
	"slices"
	"sort"
)

// @mostrar
func cajas(medidas [][2]int) int {
	orden := slices.Clone(medidas)
	slices.SortFunc(orden, func(a, b [2]int) int { // ancho igual: la más alta, antes
		return cmp.Or(a[0]-b[0], b[1]-a[1])
	})
	finales := []int{} // finales[k]: el menor alto que cierra una fila de k + 1
	for _, c := range orden {
		k := sort.SearchInts(finales, c[1])
		if k == len(finales) {
			finales = append(finales, c[1]) // alarga
		} else {
			finales[k] = c[1] // mejora un final
		}
	}
	return len(finales)
}
// @fin

func main() {
	fmt.Println(cajas([][2]int{{5, 4}, {6, 4}, {6, 7}, {2, 3}, {4, 8}}))
}
