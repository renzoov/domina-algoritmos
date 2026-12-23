package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func termina(red [][]int, dura []int) []int {
	faltan := make([]int, len(red))
	for _, vecinos := range red {
		for _, v := range vecinos {
			faltan[v]++
		}
	}
	fin := slices.Clone(dura) // si no espera a nadie, acaba en lo que dura
	var cola []int
	for n := range red {
		if faltan[n] == 0 {
			cola = append(cola, n)
		}
	}
	for i := 0; i < len(cola); i++ {
		nodo := cola[i] // su fin ya es definitivo
		for _, v := range red[nodo] {
			fin[v] = max(fin[v], fin[nodo]+dura[v]) // espera al más tardío
			faltan[v]--
			if faltan[v] == 0 {
				cola = append(cola, v)
			}
		}
	}
	return fin
}
// @fin

func main() {
	g := [][]int{{2}, {2, 3}, {4}, {4}, {5}, {}}
	d := []int{3, 2, 4, 1, 2, 5}
	fmt.Println(strings.Trim(fmt.Sprint(termina(g, d)), "[]"))
}
