package main

import (
	"fmt"
	"strings"
)

// @mostrar
func puntos(red [][]int) []int {
	entra, bajo := make([]int, len(red)), make([]int, len(red))
	critico := make([]bool, len(red))
	reloj := 0
	var baja func(x, padre int)
	baja = func(x, padre int) {
		reloj++
		entra[x], bajo[x] = reloj, reloj
		hijos := 0
		for _, v := range red[x] {
			if entra[v] != 0 {
				bajo[x] = min(bajo[x], entra[v])
				continue
			}
			hijos++
			baja(v, x)
			bajo[x] = min(bajo[x], bajo[v])
			if padre != -1 && bajo[v] >= entra[x] {
				critico[x] = true // v no puede saltarse a x
			}
		}
		if padre == -1 && hijos > 1 {
			critico[x] = true // la raíz une varias ramas
		}
	}
	var lista []int
	for x := range red {
		if entra[x] == 0 {
			baja(x, -1)
		}
	}
	for x, si := range critico {
		if si {
			lista = append(lista, x)
		}
	}
	return lista
}
// @fin

func main() {
	g := [][]int{{1, 2}, {0, 2, 3}, {0, 1}, {1, 4, 5}, {3, 5}, {3, 4, 6}, {5}}
	fmt.Println(strings.Trim(fmt.Sprint(puntos(g)), "[]"))
}
