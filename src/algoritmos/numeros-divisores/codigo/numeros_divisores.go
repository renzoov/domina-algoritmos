package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func divisores(n int) []int {
	var pequenos, grandes []int
	for d := 1; d*d <= n; d++ { // hasta la raíz
		if n%d != 0 {
			continue
		}
		pequenos = append(pequenos, d)
		if d*d != n { // la raíz, una sola vez
			grandes = append(grandes, n/d)
		}
	}
	slices.Reverse(grandes)
	return append(pequenos, grandes...)
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(divisores(36)), "[]"))
}
