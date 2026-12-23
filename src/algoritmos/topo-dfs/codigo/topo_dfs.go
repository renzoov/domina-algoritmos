package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func orden(red [][]int) []int {
	vistos := make([]bool, len(red))
	var sale []int
	var baja func(nodo int)
	baja = func(nodo int) {
		vistos[nodo] = true
		for _, v := range red[nodo] {
			if !vistos[v] {
				baja(v)
			}
		}
		sale = append(sale, nodo) // al salir: todo lo que va después ya está
	}
	for n := range red {
		if !vistos[n] {
			baja(n)
		}
	}
	slices.Reverse(sale) // se da la vuelta una sola vez
	return sale
}
// @fin

func main() {
	g := [][]int{{2}, {2, 3}, {4}, {4}, {5}, {}}
	fmt.Println(strings.Trim(fmt.Sprint(orden(g)), "[]"))
}
