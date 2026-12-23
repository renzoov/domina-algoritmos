package main

import (
	"fmt"
	"strings"
)

// @mostrar
func reinas(n int) []int {
	var columnas []int // columnas[f] = dónde está la reina de la fila f
	libre := func(c int) bool {
		f := len(columnas)
		for g, q := range columnas {
			if q == c || q-c == f-g || c-q == f-g {
				return false
			}
		}
		return true
	}
	var poner func() bool
	poner = func() bool {
		if len(columnas) == n {
			return true // todas puestas
		}
		for c := range n {
			if !libre(c) {
				continue
			}
			columnas = append(columnas, c) // elegir
			if poner() {                   // seguir
				return true
			}
			columnas = columnas[:len(columnas)-1] // deshacer
		}
		return false // en esta fila no cabe
	}
	poner()
	return columnas
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(reinas(4)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(reinas(8)), "[]"))
}
