package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func enOrden(lista []int) []int {
	copia := slices.Clone(lista) // slices.Sort cambia la lista
	slices.Sort(copia)
	return copia
}
// @fin

func main() {
	lista := []int{5, 10, 1, 9}
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(lista)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
