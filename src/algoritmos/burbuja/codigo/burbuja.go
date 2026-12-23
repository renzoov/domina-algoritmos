package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) {
	for fin := len(lista) - 1; fin > 0; fin-- {
		cambios := false
		for i := 0; i < fin; i++ {
			if lista[i] > lista[i+1] {
				lista[i], lista[i+1] = lista[i+1], lista[i]
				cambios = true
			}
		}
		if !cambios {
			return // una pasada limpia: ya está
		}
	}
}
// @fin

func main() {
	lista := []int{5, 2, 4, 1, 3}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
