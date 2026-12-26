package main

import (
	"fmt"
	"strings"
)

// @mostrar
func siguienteMayor(xs []int) []int {
	sale := make([]int, len(xs))
	var esperan []int // posiciones que aún no lo han encontrado
	for i, x := range xs {
		sale[i] = -1 // -1: no hay ninguno
		for len(esperan) > 0 && xs[esperan[len(esperan)-1]] < x {
			sale[esperan[len(esperan)-1]] = x // x es la respuesta que esperaba
			esperan = esperan[:len(esperan)-1]
		}
		esperan = append(esperan, i)
	}
	return sale
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(siguienteMayor([]int{2, 1, 5, 3, 4})), "[]"))
}
