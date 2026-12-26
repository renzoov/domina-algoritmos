package main

import (
	"fmt"
	"strings"
)

// @mostrar
func todosAmigos(son [][]bool, k int) []int { // un grupo de k en el que todos se conocen
	for m := range 1 << len(son) {
		g, vale := []int{}, true
		for i := range son {
			if m>>i&1 == 1 {
				for _, a := range g {
					vale = vale && son[a][i]
				}
				g = append(g, i)
			}
		}
		if vale && len(g) == k {
			return g
		}
	}
	return nil
}

func nadieSeConoce(son [][]bool, k int) []int { // no se resuelve: se traduce
	alReves := make([][]bool, len(son))
	for a, fila := range son {
		for _, x := range fila {
			alReves[a] = append(alReves[a], !x)
		}
	}
	return todosAmigos(alReves, k)
}
// @fin

func main() {
	son := make([][]bool, 6)
	for i := range son {
		son[i] = make([]bool, 6)
	}
	for _, p := range [][2]int{{0, 1}, {0, 2}, {1, 2}, {1, 3}, {2, 4}, {3, 4}, {3, 5}, {4, 5}} {
		son[p[0]][p[1]], son[p[1]][p[0]] = true, true
	}
	fmt.Println(strings.Trim(fmt.Sprint(todosAmigos(son, 3)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(nadieSeConoce(son, 2)), "[]"))
}
