package main

import (
	"fmt"
	"strings"
)

// @mostrar
func componentes(red [][]int) []int {
	grupo := make([]int, len(red))
	for i := range grupo {
		grupo[i] = -1 // todavía sin grupo
	}
	k := 0
	for inicio := range red {
		if grupo[inicio] != -1 {
			continue // ya lo alcanzó otro
		}
		grupo[inicio] = k
		pila := []int{inicio}
		for len(pila) > 0 { // todo lo que se alcanza es del grupo k
			nodo := pila[len(pila)-1]
			pila = pila[:len(pila)-1]
			for _, v := range red[nodo] {
				if grupo[v] == -1 {
					grupo[v] = k
					pila = append(pila, v)
				}
			}
		}
		k++
	}
	return grupo
}
// @fin

func main() {
	g := [][]int{{1, 2}, {0, 2}, {0, 1, 3}, {2}, {5}, {4, 6}, {5}, {}, {}}
	fmt.Println(strings.Trim(fmt.Sprint(componentes(g)), "[]"))
}
