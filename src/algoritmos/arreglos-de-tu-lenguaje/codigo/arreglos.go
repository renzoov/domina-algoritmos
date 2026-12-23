package main

import (
	"fmt"
	"slices"
	"strings"
)

func main() {
	// @mostrar
	lista := []int{5, 8, 2, 6}
	ultimo := lista[len(lista)-1]        // 6
	lista = append(lista, 9)             // 5 8 2 6 9
	lista = slices.Insert(lista, 1, 7)   // 5 7 8 2 6 9
	lista = slices.Delete(lista, 0, 1)   // 7 8 2 6 9
	tramo := slices.Clone(lista[1:4])    // 8 2 6
	copia := slices.Clone(lista)
	copia[0] = 0                         // lista no cambia
	// @fin
	fmt.Println(ultimo)
	for _, x := range [][]int{tramo, lista, copia} {
		fmt.Println(strings.Trim(fmt.Sprint(x), "[]"))
	}
}
