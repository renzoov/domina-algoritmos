package main

import "fmt"

// @mostrar
const infinito = 1_000_000_000 // sumar dos no se sale de un entero

type Distancias struct{ d [][]int }

func nuevoDistancias(n int, aristas [][3]int) *Distancias {
	d := make([][]int, n)
	for i := range d {
		d[i] = make([]int, n)
		for j := range d[i] {
			if i != j {
				d[i][j] = infinito
			}
		}
	}
	for _, a := range aristas {
		d[a[0]][a[1]] = min(d[a[0]][a[1]], a[2])
	}
	for k := range n { // ahora también se puede pasar por k
		for i := range n {
			for j := range n {
				d[i][j] = min(d[i][j], d[i][k]+d[k][j])
			}
		}
	}
	return &Distancias{d}
}

func (t *Distancias) entre(a, b int) int { return t.d[a][b] }
// @fin

func main() {
	a := [][3]int{{0, 1, 3}, {1, 2, 2}, {2, 3, 1}, {0, 2, 8}, {3, 0, 4}}
	t := nuevoDistancias(4, a)
	fmt.Println(t.entre(0, 3))
	fmt.Println(t.entre(2, 1))
}
