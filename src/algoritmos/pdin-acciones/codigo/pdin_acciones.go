package main

import (
	"fmt"
	"math"
)

// @mostrar
func ganancia(precios []int) int {
	const nunca = math.MinInt / 2 // la mitad: sumarle o restarle un precio no se desborda
	tengo, vendo, libre := nunca, nunca, 0
	for _, p := range precios {
		tengo, vendo, libre =
			max(tengo, libre-p), // la tenía, o la compro hoy
			tengo+p, // la vendo hoy
			max(libre, vendo) // sigo sin nada, o descanso tras vender ayer
	}
	return max(vendo, libre)
}
// @fin

func main() {
	fmt.Println(ganancia([]int{3, 5, 1, 4, 6, 2, 7}))
}
