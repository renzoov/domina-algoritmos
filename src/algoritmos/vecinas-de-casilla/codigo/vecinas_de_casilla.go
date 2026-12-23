package main

import (
	"fmt"
	"strings"
)

// @mostrar
var pasos = [][2]int{{-1, 0}, {1, 0}, {0, -1}, {0, 1}} // arriba, abajo, izquierda, derecha

func vecinas(filas, columnas, f, c int) []int {
	var r []int
	for _, p := range pasos {
		x, y := f+p[0], c+p[1]
		if x >= 0 && x < filas && y >= 0 && y < columnas { // ¿dentro del tablero?
			r = append(r, x*columnas+y)
		}
	}
	return r
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(vecinas(4, 5, 1, 2)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(vecinas(4, 5, 0, 0)), "[]"))
}
