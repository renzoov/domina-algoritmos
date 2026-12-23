package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func vuelta(km [][]int) []int {
	n := len(km)
	todas := 1<<n - 1            // todos los bits encendidos
	d := make([][]int, todas+1) // d[grupo][a]: grupo visitado, acabando en a
	antes := make([][]int, todas+1)
	for g := range d {
		d[g], antes[g] = make([]int, n), make([]int, n)
		for a := range n {
			d[g][a] = math.MaxInt / 2
		}
	}
	d[1][0] = 0 // solo la 0
	for g := 1; g <= todas; g++ {
		for a := range n {
			for b := 1; b < n; b++ {
				if g>>b&1 == 1 {
					continue // b ya está en el grupo
				}
				nuevo, total := g|1<<b, d[g][a]+km[a][b]
				if total < d[nuevo][b] {
					d[nuevo][b], antes[nuevo][b] = total, a // de qué ciudad se vino
				}
			}
		}
	}
	a, g := 1, todas // a: la última antes de volver
	for c := 2; c < n; c++ {
		if d[g][c]+km[c][0] < d[g][a]+km[a][0] {
			a = c
		}
	}
	ruta := []int{0}
	for g > 1 { // se deshace el camino
		ruta = append([]int{a}, ruta...)
		g, a = g^1<<a, antes[g][a]
	}
	return append([]int{0}, ruta...)
}
// @fin

func main() {
	km := [][]int{{0, 4, 9, 7}, {4, 0, 3, 8}, {9, 3, 0, 2}, {7, 8, 2, 0}}
	fmt.Println(strings.Trim(fmt.Sprint(vuelta(km)), "[]"))
}
