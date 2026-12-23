package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func grupos(red [][]int) []int {
	n := len(red)
	entra, bajo, grupo := make([]int, n), make([]int, n), slices.Repeat([]int{-1}, n)
	var pila []int
	reloj, k := 0, 0
	var baja func(x int)
	baja = func(x int) {
		reloj++
		entra[x], bajo[x] = reloj, reloj
		pila = append(pila, x)
		for _, v := range red[x] {
			if entra[v] == 0 { // nuevo: se baja a él
				baja(v)
				bajo[x] = min(bajo[x], bajo[v])
			} else if grupo[v] == -1 { // sigue en la pila: se puede volver a él
				bajo[x] = min(bajo[x], entra[v])
			}
		}
		if bajo[x] == entra[x] { // x es el principio de un grupo
			for grupo[x] == -1 {
				grupo[pila[len(pila)-1]] = k
				pila = pila[:len(pila)-1]
			}
			k++
		}
	}
	for x := range n {
		if entra[x] == 0 {
			baja(x)
		}
	}
	return grupo
}
// @fin

func main() {
	g := [][]int{{1}, {2, 4}, {0, 3}, {4}, {5}, {3, 6}, {7}, {6}}
	fmt.Println(strings.Trim(fmt.Sprint(grupos(g)), "[]"))
}
