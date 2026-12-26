package main

import (
	"fmt"
	"strings"
)

// @mostrar
func maximos(xs []int, k int) []int {
	var cola, sale []int // posiciones, de mayor a menor valor
	for i, x := range xs {
		for len(cola) > 0 && xs[cola[len(cola)-1]] <= x {
			cola = cola[:len(cola)-1] // nunca más será el mayor
		}
		cola = append(cola, i)
		if cola[0] == i-k {
			cola = cola[1:] // el mayor ha salido de la ventana
		}
		if i >= k-1 {
			sale = append(sale, xs[cola[0]]) // el mayor está siempre delante
		}
	}
	return sale
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(maximos([]int{4, 2, 1, 5, 3, 2, 1}, 3)), "[]"))
}
