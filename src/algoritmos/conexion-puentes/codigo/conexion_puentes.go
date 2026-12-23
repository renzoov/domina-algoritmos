package main

import (
	"fmt"
	"strings"
)

// @mostrar
func puentes(red [][]int) []string {
	entra, bajo := make([]int, len(red)), make([]int, len(red))
	var encontrados []string
	reloj := 0
	var baja func(x, padre int)
	baja = func(x, padre int) {
		reloj++
		entra[x], bajo[x] = reloj, reloj
		for _, v := range red[x] {
			if v == padre {
				continue // la arista por la que se llegó
			}
			if entra[v] != 0 {
				bajo[x] = min(bajo[x], entra[v]) // otro camino hacia arriba
				continue
			}
			baja(v, x)
			bajo[x] = min(bajo[x], bajo[v])
			if bajo[v] > entra[x] { // desde v no se sube ni hasta x
				encontrados = append(encontrados, fmt.Sprintf("%d-%d", x, v))
			}
		}
	}
	for x := range red {
		if entra[x] == 0 {
			baja(x, -1)
		}
	}
	return encontrados
}
// @fin

func main() {
	g := [][]int{{1, 2}, {0, 2, 3}, {0, 1}, {1, 4, 5}, {3, 5}, {3, 4, 6}, {5}}
	fmt.Println(strings.Join(puentes(g), " "))
}
