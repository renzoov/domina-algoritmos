package main

import (
	"fmt"
	"strings"
)

// @mostrar
func masFrecuentes(xs []int, k int) (sale []int) {
	veces := map[int]int{}
	for _, x := range xs {
		veces[x]++
	}
	cubetas := make([][]int, len(xs)+1) // cubetas[v]: los que salen v veces
	for x, v := range veces {
		cubetas[v] = append(cubetas[v], x)
	}
	for v := len(xs); v > 0 && len(sale) < k; v-- { // de más veces a menos
		sale = append(sale, cubetas[v]...)
	}
	return sale[:min(k, len(sale))]
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(masFrecuentes([]int{5, 3, 5, 9, 3, 5, 7}, 2)), "[]"))
}
