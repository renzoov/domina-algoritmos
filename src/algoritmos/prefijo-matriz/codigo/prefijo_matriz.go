package main

import "fmt"

// @mostrar
func prefijos(m [][]int) [][]int {
	p := make([][]int, len(m)+1) // una fila y una columna de ceros
	for f := range p {
		p[f] = make([]int, len(m[0])+1)
	}
	for f := range m {
		for c := range m[0] {
			p[f+1][c+1] = m[f][c] + p[f][c+1] + p[f+1][c] - p[f][c]
		}
	}
	return p
}

func rectangulo(p [][]int, f1, c1, f2, c2 int) int { // con los extremos dentro
	return p[f2+1][c2+1] - p[f1][c2+1] - p[f2+1][c1] + p[f1][c1]
}
// @fin

func main() {
	p := prefijos([][]int{{3, 1, 4, 2}, {1, 5, 9, 2}, {6, 5, 3, 5}})
	fmt.Println(rectangulo(p, 1, 1, 2, 2))
}
