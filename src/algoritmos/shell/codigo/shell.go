package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) {
	n := len(lista)
	for salto := n / 2; salto > 0; salto /= 2 {
		for i := salto; i < n; i++ {
			valor := lista[i]
			j := i
			for j >= salto && lista[j-salto] > valor {
				lista[j] = lista[j-salto]
				j -= salto
			}
			lista[j] = valor
		}
	}
}
// @fin

func main() {
	lista := []int{8, 5, 3, 7, 1, 6, 2, 4}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
