package main

import (
	"fmt"
	"strings"
)

// @mostrar
func unBit(x, p int) []int {
	return []int{
		x >> p & 1,  // consultar: 0 o 1
		x | 1<<p,    // encender
		x &^ (1 << p), // apagar: Go tiene su propio operador, &^
		x ^ 1<<p,    // cambiar
	}
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(unBit(42, 3)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(unBit(42, 2)), "[]"))
}
