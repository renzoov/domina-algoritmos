package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) {
	n := len(lista)
	for i := 0; i < n-1; i++ {
		menor := i
		for j := i + 1; j < n; j++ {
			if lista[j] < lista[menor] {
				menor = j // se guarda la posición
			}
		}
		lista[i], lista[menor] = lista[menor], lista[i]
	}
}
// @fin

func main() {
	lista := []int{5, 2, 4, 1, 3}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
