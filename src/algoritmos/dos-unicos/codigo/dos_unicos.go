package main

import (
	"fmt"
	"strings"
)

// @mostrar
func unicos(xs []int) int {
	escribe := 0           // hasta aquí, la lista ya está limpia
	for _, x := range xs { // el que lee mira todos
		if escribe == 0 || x != xs[escribe-1] {
			xs[escribe] = x // nuevo: se queda
			escribe++
		}
	}
	return escribe // cuántos valen
}
// @fin

func main() {
	xs := []int{1, 1, 2, 2, 2, 5}
	n := unicos(xs)
	fmt.Println(n)
	fmt.Println(strings.Trim(fmt.Sprint(xs[:n]), "[]"))
}
