package main

import (
	"fmt"
	"strings"
)

// @mostrar
func particion(lista []int) int {
	pivote := lista[(len(lista)-1)/2]
	i, j := 0, len(lista)-1
	for {
		for lista[i] < pivote {
			i++
		}
		for lista[j] > pivote {
			j--
		}
		if i >= j {
			return j // el corte va después de j
		}
		lista[i], lista[j] = lista[j], lista[i]
		i++
		j--
	}
}

func ordenar(lista []int) {
	if len(lista) < 2 {
		return
	}
	corte := particion(lista) + 1
	ordenar(lista[:corte])
	ordenar(lista[corte:])
}
// @fin

func main() {
	lista := []int{6, 2, 8, 4, 7, 3, 1}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
