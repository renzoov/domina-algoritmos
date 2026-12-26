package main

import (
	"fmt"
	"strings"
)

// @mostrar
func venElMar(alturas []int) []int {
	var pila []int // posiciones, de más alto a más bajo
	for i, h := range alturas {
		for len(pila) > 0 && alturas[pila[len(pila)-1]] <= h {
			pila = pila[:len(pila)-1] // el nuevo le tapa la vista para siempre
		}
		pila = append(pila, i)
	}
	return pila
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(venElMar([]int{3, 5, 2, 4, 1})), "[]"))
}
