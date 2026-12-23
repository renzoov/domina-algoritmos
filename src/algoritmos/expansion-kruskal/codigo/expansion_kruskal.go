package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func kruskal(n int, aristas [][3]int) []int {
	jefe := make([]int, n) // unión-búsqueda: cada nodo, su propio jefe
	for i := range jefe {
		jefe[i] = i
	}
	busca := func(x int) int {
		for jefe[x] != x {
			jefe[x] = jefe[jefe[x]] // acorta el camino
			x = jefe[x]
		}
		return x
	}
	orden := slices.Clone(aristas)
	slices.SortFunc(orden, func(x, y [3]int) int { return cmp.Compare(x[2], y[2]) }) // de barata a cara
	var elegidas []int
	for _, a := range orden {
		ra, rb := busca(a[0]), busca(a[1])
		if ra != rb { // une dos grupos distintos
			jefe[ra] = rb
			elegidas = append(elegidas, a[2])
		}
	}
	return elegidas
}
// @fin

func main() {
	a := [][3]int{{0, 1, 6}, {0, 2, 5}, {1, 2, 2}, {1, 3, 7}, {2, 3, 8}, {2, 4, 9}, {3, 4, 3}, {3, 5, 4}, {4, 5, 1}}
	fmt.Println(strings.Trim(fmt.Sprint(kruskal(6, a)), "[]"))
}
