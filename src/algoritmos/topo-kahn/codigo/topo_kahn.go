package main

import (
	"fmt"
	"strings"
)

// @mostrar
func orden(red [][]int) []int {
	faltan := make([]int, len(red)) // flechas que le llegan a cada uno
	for _, vecinos := range red {
		for _, v := range vecinos {
			faltan[v]++
		}
	}
	var cola []int
	for n := range red {
		if faltan[n] == 0 {
			cola = append(cola, n)
		}
	}
	for i := 0; i < len(cola); i++ {
		for _, v := range red[cola[i]] {
			faltan[v]-- // una espera menos
			if faltan[v] == 0 {
				cola = append(cola, v)
			}
		}
	}
	if len(cola) < len(red) {
		return nil // hay un ciclo
	}
	return cola
}
// @fin

func main() {
	g := [][]int{{2}, {2, 3}, {4}, {4}, {5}, {}}
	fmt.Println(strings.Trim(fmt.Sprint(orden(g)), "[]"))
}
