package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) {
	if len(lista) < 2 {
		return
	}
	pivote := lista[len(lista)/2]
	a, i, b := 0, 0, len(lista)-1
	for i <= b {
		switch {
		case lista[i] < pivote:
			lista[a], lista[i] = lista[i], lista[a]
			a++
			i++
		case lista[i] > pivote:
			lista[b], lista[i] = lista[i], lista[b]
			b-- // i no avanza: falta mirarlo
		default:
			i++
		}
	}
	ordenar(lista[:a])
	ordenar(lista[b+1:]) // los iguales no se tocan
}
// @fin

func main() {
	lista := []int{4, 1, 4, 7, 4, 2, 6}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
