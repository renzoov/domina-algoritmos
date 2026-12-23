package main

import (
	"fmt"
	"strings"
)

// @mostrar
func grados(n int, aristas [][2]int) []int {
	g := make([]int, n)
	for _, a := range aristas { // cada arista cuenta para sus dos extremos
		g[a[0]]++
		g[a[1]]++
	}
	return g
}
// @fin

func main() {
	a := [][2]int{{0, 1}, {0, 2}, {1, 2}, {1, 3}, {3, 4}}
	fmt.Println(strings.Trim(fmt.Sprint(grados(5, a)), "[]"))
}
