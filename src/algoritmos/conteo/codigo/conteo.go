package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func ordenar(lista []int) []int {
	veces := make([]int, slices.Max(lista)+1) // una casilla por valor
	for _, x := range lista {
		veces[x]++
	}
	sale := make([]int, 0, len(lista))
	for valor, n := range veces {
		for range n {
			sale = append(sale, valor)
		}
	}
	return sale
}
// @fin

func main() {
	lista := []int{3, 0, 2, 3, 0, 5}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
