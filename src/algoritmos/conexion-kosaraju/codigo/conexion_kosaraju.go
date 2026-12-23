package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func grupos(red [][]int) []int {
	n := len(red)
	alReves := make([][]int, n)
	for a, vecinos := range red {
		for _, b := range vecinos {
			alReves[b] = append(alReves[b], a)
		}
	}

	vistos := make([]bool, n)
	var sale []int
	var primera func(x int)
	primera = func(x int) { // apunta cada nodo al salir
		vistos[x] = true
		for _, v := range red[x] {
			if !vistos[v] {
				primera(v)
			}
		}
		sale = append(sale, x)
	}
	for x := range n {
		if !vistos[x] {
			primera(x)
		}
	}

	grupo := slices.Repeat([]int{-1}, n)
	k := 0
	for _, inicio := range slices.Backward(sale) { // del último que salió al primero
		if grupo[inicio] != -1 {
			continue
		}
		grupo[inicio] = k
		pila := []int{inicio}
		for len(pila) > 0 { // con las flechas al revés
			x := pila[len(pila)-1]
			pila = pila[:len(pila)-1]
			for _, v := range alReves[x] {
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
	g := [][]int{{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}}
	fmt.Println(strings.Trim(fmt.Sprint(grupos(g)), "[]"))
}
