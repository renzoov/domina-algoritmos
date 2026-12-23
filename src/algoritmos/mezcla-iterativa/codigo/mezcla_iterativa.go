package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func ordenar(lista []int) []int {
	n := len(lista)
	origen, destino := slices.Clone(lista), make([]int, n)
	for tam := 1; tam < n; tam *= 2 {
		for desde := 0; desde < n; desde += 2 * tam {
			medio, fin := min(desde+tam, n), min(desde+2*tam, n)
			i, j := desde, medio
			for k := desde; k < fin; k++ {
				if j == fin || (i < medio && origen[i] <= origen[j]) {
					destino[k] = origen[i]
					i++
				} else {
					destino[k] = origen[j]
					j++
				}
			}
		}
		origen, destino = destino, origen // cambian de papel
	}
	return origen
}
// @fin

func main() {
	lista := []int{6, 3, 8, 1, 7}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
