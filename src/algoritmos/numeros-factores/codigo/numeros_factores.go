package main

import (
	"fmt"
	"strings"
)

// @mostrar
func factores(n int) []int {
	var primos []int
	for p := 2; p*p <= n; p++ { // n va bajando, y la raíz también
		for n%p == 0 {
			primos = append(primos, p)
			n /= p
		}
	}
	if n > 1 {
		primos = append(primos, n) // lo que queda es primo
	}
	return primos
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(factores(360)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(factores(84)), "[]"))
}
