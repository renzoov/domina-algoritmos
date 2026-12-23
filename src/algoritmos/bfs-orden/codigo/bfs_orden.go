package main

import (
	"fmt"
	"strings"
)

// @mostrar
func bfs(red [][]int, inicio int) []int {
	vistos := make([]bool, len(red))
	vistos[inicio] = true
	cola := []int{inicio}
	// En vez de sacar del principio, avanzamos con i
	for i := 0; i < len(cola); i++ {
		for _, v := range red[cola[i]] {
			if !vistos[v] {
				vistos[v] = true // se marca al entrar, no al salir
				cola = append(cola, v)
			}
		}
	}
	return cola // todos, en el orden en que entraron
}
// @fin

func main() {
	g := [][]int{{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}}
	fmt.Println(strings.Trim(fmt.Sprint(bfs(g, 0)), "[]"))
}
