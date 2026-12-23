package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func asigna(costo [][]int) []int {
	n := len(costo)
	dueno := slices.Repeat([]int{-1}, n)
	for nueva := range n { // llega una persona
		sube := slices.Clone(costo[nueva]) // lo que sube el total si se ocupa cada tarea
		viene := slices.Repeat([]int{-1}, n)
		for cambia := true; cambia; { // Bellman-Ford
			cambia = false
			for t, p := range dueno {
				if p == -1 {
					continue
				}
				for u := range n { // ¿y si p deja la t y pasa a la u?
					if total := sube[t] - costo[p][t] + costo[p][u]; total < sube[u] {
						sube[u], viene[u], cambia = total, t, true
					}
				}
			}
		}
		t := -1 // la tarea libre que menos sube
		for u := range n {
			if dueno[u] == -1 && (t < 0 || sube[u] < sube[t]) {
				t = u
			}
		}
		for ; viene[t] != -1; t = viene[t] {
			dueno[t] = dueno[viene[t]] // se hacen los cambios
		}
		dueno[t] = nueva
	}
	return dueno
}
// @fin

func main() {
	g := [][]int{{1, 2, 6}, {2, 6, 7}, {5, 4, 6}}
	fmt.Println(strings.Trim(fmt.Sprint(asigna(g)), "[]"))
}
