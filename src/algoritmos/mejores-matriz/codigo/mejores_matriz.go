package main

import "fmt"

// @mostrar
func cuantos(m [][]int, x int) int { // cuántos hay menores o iguales que x
	f, c, total := len(m)-1, 0, 0 // desde la esquina de abajo a la izquierda
	for f >= 0 && c < len(m) {
		if m[f][c] <= x {
			total += f + 1 // toda la columna, de f hacia arriba
			c++
		} else {
			f--
		}
	}
	return total
}

func kEsimo(m [][]int, k int) int {
	n := len(m)
	desde, hasta := m[0][0], m[n-1][n-1]
	for desde < hasta {
		medio := desde + (hasta-desde)/2 // hacia abajo también con negativos
		if cuantos(m, medio) >= k {
			hasta = medio
		} else {
			desde = medio + 1
		}
	}
	return desde
}
// @fin

func main() {
	fmt.Println(kEsimo([][]int{{1, 5, 9}, {10, 11, 13}, {12, 13, 15}}, 8))
}
