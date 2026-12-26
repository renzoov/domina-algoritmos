package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

// @mostrar
func camaras(calles [][2]int) map[int]bool {
	puestas := map[int]bool{}
	for _, c := range calles {
		if !puestas[c[0]] && !puestas[c[1]] { // calle sin vigilar
			puestas[c[0]], puestas[c[1]] = true, true // en las dos puntas
		}
	}
	return puestas
}
// @fin

func main() {
	r := camaras([][2]int{{0, 1}, {0, 2}, {0, 3}, {3, 4}, {3, 5}, {5, 6}})
	fmt.Println(strings.Trim(fmt.Sprint(slices.Sorted(maps.Keys(r))), "[]"))
}
