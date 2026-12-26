package main

import (
	"fmt"
	"strings"
)

// @mostrar
func dias(temperaturas []int) []int {
	espera := make([]int, len(temperaturas))
	for i := len(temperaturas) - 2; i >= 0; i-- { // de atrás hacia delante
		j := i + 1
		for temperaturas[j] <= temperaturas[i] && espera[j] > 0 {
			j += espera[j] // salta a uno más cálido que j
		}
		if temperaturas[j] > temperaturas[i] {
			espera[i] = j - i
		}
	}
	return espera
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(dias([]int{20, 18, 19, 23, 21, 24})), "[]"))
}
