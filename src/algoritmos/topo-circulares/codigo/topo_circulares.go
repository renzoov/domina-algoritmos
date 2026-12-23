package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func ciclo(red [][]int) []int {
	var enMarcha []int // el camino actual
	terminados := make([]bool, len(red))
	var baja func(nodo int) []int
	baja = func(nodo int) []int {
		enMarcha = append(enMarcha, nodo)
		for _, v := range red[nodo] {
			if donde := slices.Index(enMarcha, v); donde >= 0 {
				return enMarcha[donde:] // el ciclo: desde v hasta aquí
			}
			if terminados[v] {
				continue
			}
			if c := baja(v); c != nil {
				return c
			}
		}
		enMarcha = enMarcha[:len(enMarcha)-1]
		terminados[nodo] = true
		return nil
	}
	for n := range red {
		if terminados[n] {
			continue
		}
		if c := baja(n); c != nil {
			return c
		}
	}
	return nil // no hay ninguno
}
// @fin

func main() {
	g := [][]int{{2}, {2, 3}, {4}, {2}, {3, 5}, {}}
	fmt.Println(strings.Trim(fmt.Sprint(ciclo(g)), "[]"))
}
