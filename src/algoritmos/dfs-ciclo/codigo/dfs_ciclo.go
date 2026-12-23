package main

import "fmt"

// @mostrar
const (
	nuevo = iota
	enMarcha
	terminado
)

func hayCiclo(red [][]int) bool {
	estado := make([]int, len(red)) // todos empiezan en nuevo
	var baja func(nodo int) bool
	baja = func(nodo int) bool {
		estado[nodo] = enMarcha
		for _, v := range red[nodo] {
			if estado[v] == enMarcha { // está en el camino que nos trajo aquí
				return true
			}
			if estado[v] == nuevo && baja(v) {
				return true
			}
		}
		estado[nodo] = terminado
		return false
	}
	for n := range red {
		if estado[n] == nuevo && baja(n) {
			return true
		}
	}
	return false
}
// @fin

func main() {
	g := [][]int{{1}, {2, 3}, {4}, {4}, {1}}
	h := [][]int{{1}, {2, 3}, {4}, {4}, {}}
	if hayCiclo(g) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if hayCiclo(h) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
