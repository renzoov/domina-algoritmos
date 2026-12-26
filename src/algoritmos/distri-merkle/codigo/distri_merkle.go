package main

import (
	"fmt"
	"strings"
)

// @mostrar
func mezcla(texto string) int { // de juguete: en serio se usa SHA-256
	h := 2026
	for _, letra := range texto {
		h = (h*48271 + int(letra)) % 2147483647
	}
	return h
}

func arbol(bloques []string) [][]int {
	n := []int{}
	for _, b := range bloques {
		n = append(n, mezcla(b)) // abajo, un hash por bloque
	}
	niveles := [][]int{n}
	for len(n) > 1 {
		sube := []int{}
		for i := 0; i < len(n); i += 2 {
			sube = append(sube, mezcla(fmt.Sprintf("%d,%d", n[i], n[min(i+1, len(n)-1)])))
		}
		niveles, n = append(niveles, sube), sube
	}
	return niveles // arriba, uno solo: la raíz
}

func distintos(a, b [][]int, nivel, i int) []int {
	if i >= len(a[nivel]) || a[nivel][i] == b[nivel][i] {
		return nil // iguales: no hace falta mirar debajo
	}
	if nivel == 0 {
		return []int{i}
	}
	return append(distintos(a, b, nivel-1, 2*i), distintos(a, b, nivel-1, 2*i+1)...)
}
// @fin

func main() {
	a := arbol(strings.Fields("pan sal sol mar luz pez rio uva"))
	b := arbol(strings.Fields("pan sal sol mar luz pes rio uva"))
	arriba := len(a) - 1
	if a[arriba][0] == b[arriba][0] {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(strings.Trim(fmt.Sprint(distintos(a, b, arriba, 0)), "[]"))
}
