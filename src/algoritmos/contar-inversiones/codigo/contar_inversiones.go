package main

import (
	"fmt"
	"slices"
)

// @mostrar
// Ordena la lista y devuelve cuántas inversiones tenía
func contar(lista []int) int {
	if len(lista) < 2 {
		return 0
	}
	medio := len(lista) / 2
	a, b := slices.Clone(lista[:medio]), slices.Clone(lista[medio:])
	total := contar(a) + contar(b)
	i, j := 0, 0
	for k := range lista {
		if j == len(b) || (i < len(a) && a[i] <= b[j]) {
			lista[k] = a[i]
			i++
		} else {
			lista[k] = b[j]
			j++
			total += len(a) - i // adelanta a todos los que quedan en a
		}
	}
	return total
}
// @fin

func main() {
	fmt.Println(contar([]int{5, 2, 4, 1, 3}))
	fmt.Println(contar([]int{1, 2, 3}))
}
