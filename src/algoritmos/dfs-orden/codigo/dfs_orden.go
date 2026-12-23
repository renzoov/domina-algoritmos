package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func dfs(red [][]int, inicio int) []int {
	var orden []int
	vistos := make([]bool, len(red))
	var baja func(nodo int)
	baja = func(nodo int) {
		vistos[nodo] = true
		orden = append(orden, nodo)
		for _, v := range red[nodo] {
			if !vistos[v] {
				baja(v) // hasta el fondo, antes de mirar el siguiente
			}
		}
	}
	baja(inicio)
	return orden
}

func dfsPila(red [][]int, inicio int) []int {
	var orden []int
	vistos := make([]bool, len(red))
	pila := []int{inicio}
	for len(pila) > 0 {
		nodo := pila[len(pila)-1]
		pila = pila[:len(pila)-1]
		if vistos[nodo] { // pudo entrar varias veces
			continue
		}
		vistos[nodo] = true
		orden = append(orden, nodo)
		for _, v := range slices.Backward(red[nodo]) { // al revés: el primero queda arriba
			if !vistos[v] {
				pila = append(pila, v)
			}
		}
	}
	return orden
}
// @fin

func main() {
	g := [][]int{{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}}
	fmt.Println(strings.Trim(fmt.Sprint(dfs(g, 0)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(dfsPila(g, 0)), "[]"))
}
