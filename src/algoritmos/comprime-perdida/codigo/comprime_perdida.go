package main

import (
	"fmt"
	"strings"
)

// @mostrar
func redondea(tonos []int, paso int) []int {
	nuevos := make([]int, len(tonos))
	for i, x := range tonos {
		nuevos[i] = (x + paso/2) / paso * paso // al múltiplo más cercano
	}
	return nuevos
}

func mayorError(a, b []int) int {
	mayor := 0
	for i := range a {
		mayor = max(mayor, a[i]-b[i], b[i]-a[i])
	}
	return mayor
}
// @fin

func main() {
	tonos := []int{98, 101, 97, 103, 180, 184, 181, 186}
	nuevos := redondea(tonos, 32)
	fmt.Println(strings.Trim(fmt.Sprint(nuevos), "[]"))
	fmt.Println(mayorError(tonos, nuevos))
}
