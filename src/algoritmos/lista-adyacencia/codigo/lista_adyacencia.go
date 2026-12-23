package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Red struct{ v [][]int } // una lista por nodo

func nuevoRed(n int) *Red { return &Red{make([][]int, n)} }

// En los dos sentidos
func (g *Red) une(a, b int) {
	g.v[a] = append(g.v[a], b)
	g.v[b] = append(g.v[b], a)
}

// Ya están juntos
func (g *Red) vecinos(a int) []int { return g.v[a] }
// @fin

func main() {
	g := nuevoRed(5)
	g.une(0, 1)
	g.une(0, 2)
	g.une(1, 2)
	g.une(1, 3)
	g.une(3, 4)
	fmt.Println(strings.Trim(fmt.Sprint(g.vecinos(1)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(g.vecinos(4)), "[]"))
}
