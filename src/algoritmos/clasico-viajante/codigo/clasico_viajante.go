package main

import (
	"fmt"
	"math"
	"slices"
)

// @mostrar
func viajante(km [][]int) int {
	n, lejos := len(km), math.MaxInt/2
	mejor := make([][]int, 1<<n) // mejor[grupo][a]: visitar el grupo y acabar en a
	for i := range mejor {
		mejor[i] = slices.Repeat([]int{lejos}, n)
	}
	mejor[1][0] = 0 // el grupo {0}
	for grupo := range mejor {
		for a := range n {
			if mejor[grupo][a] == lejos {
				continue
			}
			for b := range n {
				if grupo>>b&1 == 1 {
					continue // b ya está en el grupo
				}
				nuevo := grupo | 1<<b
				mejor[nuevo][b] = min(mejor[nuevo][b], mejor[grupo][a]+km[a][b])
			}
		}
	}
	total := lejos
	for a, d := range mejor[len(mejor)-1] {
		total = min(total, d+km[a][0])
	}
	return total
}
// @fin

func main() {
	g := [][]int{{0, 18, 14, 25, 14, 11}, {18, 0, 22, 10, 8, 11}, {14, 22, 0, 32, 15, 21}, {25, 10, 32, 0, 18, 15}, {14, 8, 15, 18, 0, 12}, {11, 11, 21, 15, 12, 0}}
	fmt.Println(viajante(g))
}
