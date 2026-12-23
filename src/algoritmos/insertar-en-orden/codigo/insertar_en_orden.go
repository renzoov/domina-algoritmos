package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func donde(lista []int, x int) int {
	izq, der := 0, len(lista)-1
	for izq <= der {
		medio := izq + (der-izq)/2
		if lista[medio] < x {
			izq = medio + 1
		} else {
			der = medio - 1
		}
	}
	return izq // el primero que no es menor que x
}

func insertar(lista []int, x int) []int {
	return slices.Insert(lista, donde(lista, x), x)
}
// @fin

func main() {
	lista := []int{2, 5, 8, 12}
	fmt.Println(donde(lista, 6))
	for _, x := range []int{6, 20} {
		lista = insertar(lista, x)
	}
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
