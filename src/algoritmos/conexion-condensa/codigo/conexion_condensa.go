package main

import (
	"fmt"
	"strings"
)

// @mostrar
func condensa(red [][]int, grupo []int) []string {
	vistas := map[string]bool{}
	var flechas []string
	for a, vecinos := range red {
		for _, b := range vecinos {
			f := fmt.Sprintf("%d-%d", grupo[a], grupo[b])
			if grupo[a] != grupo[b] && !vistas[f] { // las de dentro sobran
				vistas[f] = true
				flechas = append(flechas, f)
			}
		}
	}
	return flechas
}
// @fin

func main() {
	g := [][]int{{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}}
	c := []int{0, 0, 0, 1, 1, 1, 2, 2}
	fmt.Println(strings.Join(condensa(g, c), " "))
}
