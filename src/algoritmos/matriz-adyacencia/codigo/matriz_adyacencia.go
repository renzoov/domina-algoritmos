package main

import "fmt"

// @mostrar
type Matriz struct{ m [][]bool } // una fila por nodo

func nuevoMatriz(n int) *Matriz {
	m := make([][]bool, n)
	for i := range m {
		m[i] = make([]bool, n)
	}
	return &Matriz{m}
}

func (g *Matriz) une(a, b int) { g.m[a][b], g.m[b][a] = true, true } // en los dos sentidos

func (g *Matriz) hay(a, b int) bool { return g.m[a][b] }

// Hay que mirar la fila entera
func (g *Matriz) grado(a int) int {
	c := 0
	for _, x := range g.m[a] {
		if x {
			c++
		}
	}
	return c
}
// @fin

func main() {
	g := nuevoMatriz(5)
	g.une(0, 1)
	g.une(0, 2)
	g.une(1, 2)
	g.une(1, 3)
	g.une(3, 4)
	if g.hay(1, 3) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if g.hay(1, 4) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(g.grado(1))
}
