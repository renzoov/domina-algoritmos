package main

import (
	"fmt"
	"strings"
)

// @mostrar
func menosUno(xs []int) []int {
	sale := make([]int, len(xs))
	antes, despues := 1, 1
	for i, x := range xs {
		sale[i] = antes // producto de los de su izquierda
		antes *= x
	}
	for i := len(xs) - 1; i >= 0; i-- {
		sale[i] *= despues // por el de los de su derecha
		despues *= xs[i]
	}
	return sale
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(menosUno([]int{2, 3, 4, 5})), "[]"))
}
