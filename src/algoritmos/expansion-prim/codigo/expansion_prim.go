package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func prim(red [][][2]int) []int {
	cable := make([]int, len(red)) // el más barato que lo une con la zona
	dentro := make([]bool, len(red))
	for i := range cable {
		cable[i] = math.MaxInt
	}
	cable[0] = 0
	var elegidas []int
	for range red {
		nodo := -1
		for x := range red {
			if !dentro[x] && (nodo < 0 || cable[x] < cable[nodo]) {
				nodo = x
			}
		}
		dentro[nodo] = true // entra en la zona
		if nodo != 0 {
			elegidas = append(elegidas, cable[nodo])
		}
		for _, a := range red[nodo] {
			if v, precio := a[0], a[1]; !dentro[v] {
				cable[v] = min(cable[v], precio) // solo el precio, sin sumar
			}
		}
	}
	return elegidas
}
// @fin

func main() {
	g := [][][2]int{{{1, 6}, {2, 5}}, {{0, 6}, {2, 2}, {3, 7}}, {{0, 5}, {1, 2}, {3, 8}, {4, 9}}, {{1, 7}, {2, 8}, {4, 3}, {5, 4}}, {{2, 9}, {3, 3}, {5, 1}}, {{3, 4}, {4, 1}}}
	fmt.Println(strings.Trim(fmt.Sprint(prim(g)), "[]"))
}
