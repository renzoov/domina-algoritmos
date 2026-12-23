package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func equipos(red [][]int) []int {
	lado := slices.Repeat([]int{-1}, len(red))
	for inicio := range red { // por si hay varios trozos
		if lado[inicio] != -1 {
			continue
		}
		lado[inicio] = 0
		cola := []int{inicio}
		for i := 0; i < len(cola); i++ {
			x := cola[i]
			for _, v := range red[x] {
				if lado[v] == -1 {
					lado[v] = 1 - lado[x] // el equipo contrario
					cola = append(cola, v)
				} else if lado[v] == lado[x] {
					return nil // dos vecinos en el mismo equipo
				}
			}
		}
	}
	return lado
}
// @fin

func main() {
	g := [][]int{{1, 3}, {0, 2, 4}, {1, 5}, {0, 4}, {1, 3, 5}, {2, 4}}
	fmt.Println(strings.Trim(fmt.Sprint(equipos(g)), "[]"))
}
