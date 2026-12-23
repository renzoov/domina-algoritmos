package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

func main() {
	// @mostrar
	numeros := []int{10, 9, 1, 25}
	slices.SortFunc(numeros, func(a, b int) int {
		return cmp.Compare(b, a) // al revés: de mayor a menor
	})

	palabras := []string{"pera", "uva", "sandia", "melon"}
	slices.SortFunc(palabras, func(a, b string) int {
		return cmp.Compare(len(a), len(b))
	})
	// @fin

	fmt.Println(strings.Trim(fmt.Sprint(numeros), "[]"))
	fmt.Println(strings.Join(palabras, " "))
}
