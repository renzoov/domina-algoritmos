package main

import (
	"fmt"
	"strings"
)

// @mostrar
func cuadrados(xs []int) []int {
	sale := make([]int, len(xs))
	i, j := 0, len(xs)-1
	for k := len(xs) - 1; k >= 0; k-- { // se llena desde el final
		a, b := xs[i]*xs[i], xs[j]*xs[j]
		if a > b { // el mayor está en una de las puntas
			sale[k] = a
			i++
		} else {
			sale[k] = b
			j--
		}
	}
	return sale
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(cuadrados([]int{-7, -2, 0, 3, 5})), "[]"))
}
