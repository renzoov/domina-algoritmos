package main

import (
	"fmt"
	"strings"
)

// @mostrar
func sudoku(t [][]int) []string { // 0 = vacía
	n, lado := len(t), 1
	for lado*lado < n { // 2 en el de 4 × 4, 3 en el de 9 × 9
		lado++
	}
	cabe := func(f, c, x int) bool {
		for i := range n {
			cuadro := t[f-f%lado+i/lado][c-c%lado+i%lado]
			if t[f][i] == x || t[i][c] == x || cuadro == x {
				return false
			}
		}
		return true
	}
	var rellenar func(casilla int) bool
	rellenar = func(casilla int) bool {
		if casilla == n*n {
			return true // tablero lleno
		}
		f, c := casilla/n, casilla%n
		if t[f][c] != 0 {
			return rellenar(casilla + 1) // ya venía puesta
		}
		for x := 1; x <= n; x++ {
			if !cabe(f, c, x) {
				continue
			}
			t[f][c] = x // elegir
			if rellenar(casilla + 1) { // seguir
				return true
			}
			t[f][c] = 0 // deshacer
		}
		return false
	}
	rellenar(0)
	var filas []string
	for _, fila := range t {
		filas = append(filas, strings.Trim(strings.ReplaceAll(fmt.Sprint(fila), " ", ""), "[]"))
	}
	return filas
}
// @fin

func main() {
	t := [][]int{{1, 0, 0, 0}, {0, 0, 3, 0}, {0, 4, 0, 0}, {0, 0, 0, 2}}
	fmt.Println(strings.Join(sudoku(t), " "))
}
