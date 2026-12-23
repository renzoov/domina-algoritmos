package main

import (
	"fmt"
	"strings"
)

// @mostrar
func criba(n int) []int {
	tachado := make([]bool, n+1) // empieza todo sin tachar
	var primos []int
	for p := 2; p <= n; p++ {
		if tachado[p] {
			continue
		}
		primos = append(primos, p)
		for m := p * p; m <= n; m += p { // lo de antes ya está tachado
			tachado[m] = true
		}
	}
	return primos
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(criba(50)), "[]"))
}
