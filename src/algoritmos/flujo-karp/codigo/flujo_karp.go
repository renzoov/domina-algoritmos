package main

import (
	"fmt"
	"math"
	"slices"
	"strings"
)

// @mostrar
func caminos(cabe [][]int, inicio, fin int) []int {
	resto := make([][]int, len(cabe))
	for i, fila := range cabe {
		resto[i] = slices.Clone(fila)
	}
	var pasan []int
	for {
		viene := slices.Repeat([]int{-1}, len(cabe)) // BFS: de dónde se llegó a cada nodo
		viene[inicio] = inicio
		cola := []int{inicio}
		for i := 0; i < len(cola); i++ {
			for v, hueco := range resto[cola[i]] {
				if hueco > 0 && viene[v] < 0 {
					viene[v] = cola[i]
					cola = append(cola, v)
				}
			}
		}
		if viene[fin] < 0 {
			return pasan // ya no hay camino con hueco
		}
		pasa := math.MaxInt
		for v := fin; v != inicio; v = viene[v] {
			pasa = min(pasa, resto[viene[v]][v]) // el tramo más estrecho
		}
		for v := fin; v != inicio; v = viene[v] {
			resto[viene[v]][v] -= pasa
			resto[v][viene[v]] += pasa // se apunta la vuelta
		}
		pasan = append(pasan, pasa)
	}
}
// @fin

func main() {
	g := [][]int{{0, 9, 6, 0, 0, 0}, {0, 0, 3, 5, 0, 0}, {0, 0, 0, 0, 8, 0}, {0, 0, 0, 0, 0, 7}, {0, 0, 0, 2, 0, 7}, {0, 0, 0, 0, 0, 0}}
	fmt.Println(strings.Trim(fmt.Sprint(caminos(g, 0, 5)), "[]"))
}
