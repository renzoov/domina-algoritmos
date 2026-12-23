package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func ordenar(lista []int) []int {
	if len(lista) < 2 {
		return lista
	}
	ultimo := len(lista) - 1
	pivote := lista[ultimo]
	var menores, mayores []int
	for _, x := range lista[:ultimo] {
		if x < pivote {
			menores = append(menores, x)
		} else {
			mayores = append(mayores, x)
		}
	}
	return slices.Concat(ordenar(menores), []int{pivote}, ordenar(mayores))
}
// @fin

func main() {
	lista := []int{6, 2, 8, 1, 7, 3, 4}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
