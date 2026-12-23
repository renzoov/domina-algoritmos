package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) {
	for i := 1; i < len(lista); i++ {
		valor := lista[i]
		j := i
		for j > 0 && lista[j-1] > valor {
			lista[j] = lista[j-1] // el mayor se corre
			j--
		}
		lista[j] = valor
	}
}
// @fin

func main() {
	lista := []int{5, 2, 4, 1, 3}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
