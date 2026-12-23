package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenar(lista []int) []int {
	if len(lista) < 2 {
		return lista // uno solo ya está en orden
	}
	medio := len(lista) / 2
	return mezclar(ordenar(lista[:medio]), ordenar(lista[medio:]))
}

func mezclar(a, b []int) []int {
	sale := make([]int, 0, len(a)+len(b))
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] {
			sale = append(sale, a[i])
			i++
		} else {
			sale = append(sale, b[j])
			j++
		}
	}
	sale = append(sale, a[i:]...)
	return append(sale, b[j:]...)
}
// @fin

func main() {
	lista := []int{6, 3, 8, 1, 7, 2, 5, 4}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
