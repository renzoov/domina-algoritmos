package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

// @mostrar
func reparto(xs []int, justa bool, i int, veces map[string]int) {
	if i == len(xs) { // veces: cada orden y cuántas suertes llevan a él
		veces[fmt.Sprint(xs)]++
		return
	}
	desde := 0
	if justa {
		desde = i // la justa solo elige entre los que quedan
	}
	for j := desde; j < len(xs); j++ { // todas las suertes, no una al azar
		xs[i], xs[j] = xs[j], xs[i]
		reparto(xs, justa, i+1, veces)
		xs[i], xs[j] = xs[j], xs[i] // deshace
	}
}
// @fin

func main() {
	for _, justa := range []bool{false, true} {
		veces := map[string]int{}
		reparto([]int{1, 2, 3}, justa, 0, veces)
		sale := []string{}
		for _, k := range slices.Sorted(maps.Keys(veces)) {
			sale = append(sale, fmt.Sprint(veces[k]))
		}
		fmt.Println(strings.Join(sale, " "))
	}
}
