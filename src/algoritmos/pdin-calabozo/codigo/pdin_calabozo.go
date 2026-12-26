package main

import (
	"fmt"
	"math"
)

// @mostrar
func vidaMinima(sala [][]int) int {
	alto, ancho := len(sala), len(sala[0])
	d := make([][]int, alto) // d[f][c]: la vida con la que hay que entrar ahí
	for f := alto - 1; f >= 0; f-- { // desde el final hacia el principio
		d[f] = make([]int, ancho)
		for c := ancho - 1; c >= 0; c-- {
			sale := math.MaxInt
			if f+1 < alto {
				sale = d[f+1][c]
			}
			if c+1 < ancho {
				sale = min(sale, d[f][c+1])
			}
			if f == alto-1 && c == ancho-1 {
				sale = 1 // al final basta con salir con 1
			}
			d[f][c] = max(1, sale-sala[f][c]) // nunca se puede entrar con menos de 1
		}
	}
	return d[0][0]
}
// @fin

func main() {
	fmt.Println(vidaMinima([][]int{{-1, -4, 2}, {-3, -2, 5}, {4, -6, -1}}))
}
