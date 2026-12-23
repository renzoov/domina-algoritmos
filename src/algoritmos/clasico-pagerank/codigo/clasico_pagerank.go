package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func importancia(enlaces [][]int) []int {
	n := len(enlaces)
	todas, porcentaje := make([]int, n), make([]int, n)
	peso := make([]float64, n)
	for i := range n {
		todas[i] = i
		peso[i] = 1 / float64(n) // al empezar, todas igual
	}
	for range 50 {
		nuevo := make([]float64, n)
		for i := range nuevo {
			nuevo[i] = 0.15 / float64(n) // quien se cansa salta a cualquiera
		}
		for pagina, destinos := range enlaces {
			if len(destinos) == 0 {
				destinos = todas // sin enlaces: también a cualquiera
			}
			for _, v := range destinos {
				nuevo[v] += 0.85 * peso[pagina] / float64(len(destinos))
			}
		}
		peso = nuevo
	}
	for i, p := range peso {
		porcentaje[i] = int(math.Round(100 * p))
	}
	return porcentaje
}
// @fin

func main() {
	g := [][]int{{1, 2}, {2}, {0}, {2}}
	fmt.Println(strings.Trim(fmt.Sprint(importancia(g)), "[]"))
}
