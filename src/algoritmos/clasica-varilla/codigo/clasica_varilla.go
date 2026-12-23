package main

import (
	"fmt"
	"strings"
)

// @mostrar
func corta(precios []int) []int { // precios[k]: lo que vale un trozo de k + 1 metros
	n := len(precios)
	mejor, primero := make([]int, n+1), make([]int, n+1)
	for largo := 1; largo <= n; largo++ {
		for t := 1; t <= largo; t++ {
			if valor := precios[t-1] + mejor[largo-t]; valor > mejor[largo] {
				mejor[largo] = valor
				primero[largo] = t // se apunta el primer corte
			}
		}
	}
	salida := []int{mejor[n]}
	for queda := n; queda > 0; queda -= primero[queda] {
		salida = append(salida, primero[queda])
	}
	return salida
}
// @fin

func main() {
	ps := []int{1, 5, 8, 9, 10, 17, 17, 20}
	fmt.Println(strings.Trim(fmt.Sprint(corta(ps)), "[]"))
}
