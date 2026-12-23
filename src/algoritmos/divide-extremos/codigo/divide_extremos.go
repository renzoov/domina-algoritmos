package main

import (
	"fmt"
	"strings"
)

// @mostrar
func extremos(xs []int, desde, hasta int) []int {
	if desde == hasta { // un solo número: respuesta inmediata
		return []int{xs[desde], xs[desde]}
	}
	medio := (desde + hasta) / 2       // 1. partir
	a := extremos(xs, desde, medio)    // 2. resolver cada mitad
	b := extremos(xs, medio+1, hasta)
	return []int{min(a[0], b[0]), max(a[1], b[1])} // 3. juntar
}
// @fin

func main() {
	xs := []int{7, 2, 9, 4, 1, 8, 6, 3}
	fmt.Println(strings.Trim(fmt.Sprint(extremos(xs, 0, 7)), "[]"))
}
