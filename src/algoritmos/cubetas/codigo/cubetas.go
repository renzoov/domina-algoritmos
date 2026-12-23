package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func ordenar(lista []int) []int {
	n, tope := len(lista), 100
	cubetas := make([][]int, n)
	for _, x := range lista {
		i := x * n / tope // de 0 a n - 1
		cubetas[i] = append(cubetas[i], x)
	}
	sale := make([]int, 0, n)
	for _, c := range cubetas {
		slices.Sort(c) // son muy pocos
		sale = append(sale, c...)
	}
	return sale
}
// @fin

func main() {
	lista := []int{42, 7, 58, 31, 49, 12, 85, 37}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
