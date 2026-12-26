package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Cambio struct{ desde, hasta, x int }

func aplica(n int, cambios []Cambio) []int {
	d := make([]int, n+1) // un hueco más, para los que llegan al final
	for _, c := range cambios {
		d[c.desde] += c.x   // aquí empieza
		d[c.hasta+1] -= c.x // aquí ya no
	}
	for i := 1; i < n; i++ {
		d[i] += d[i-1] // sumas de prefijos: cada uno, con todo lo anterior
	}
	return d[:n]
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(aplica(6, []Cambio{{1, 3, 2}, {2, 5, 3}, {0, 1, -1}})), "[]"))
}
