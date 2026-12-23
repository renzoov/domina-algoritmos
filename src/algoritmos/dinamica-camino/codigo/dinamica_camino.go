package main

import (
	"fmt"
	"math"
)

// @mostrar
func camino(precio [][]int) string {
	d := make([][]int, len(precio)) // 1. la tabla, como siempre
	lee := func(f, c int) int {
		if f < 0 || c < 0 {
			return math.MaxInt
		}
		return d[f][c]
	}
	for f, fila := range precio {
		d[f] = make([]int, len(fila))
		for c, p := range fila {
			if f+c > 0 {
				p += min(lee(f-1, c), lee(f, c-1))
			}
			d[f][c] = p
		}
	}
	f, c, pasos := len(d)-1, len(d[0])-1, "" // 2. desde el final, hacia atrás
	for f+c > 0 {
		if lee(f-1, c) <= lee(f, c-1) {
			pasos = "A" + pasos // se vino de arriba
			f--
		} else {
			pasos = "D" + pasos // se vino de la izquierda
			c--
		}
	}
	return pasos
}
// @fin

func main() {
	t := [][]int{{1, 3, 1, 5}, {2, 8, 1, 2}, {4, 1, 6, 1}}
	fmt.Println(camino(t))
}
