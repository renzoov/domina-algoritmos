package main

import (
	"fmt"
	"strings"
)

// @mostrar
func particion(lista []int) int {
	ultimo := len(lista) - 1
	pivote := lista[ultimo]
	i := 0 // aquí irá el próximo menor
	for j := 0; j < ultimo; j++ {
		if lista[j] < pivote {
			lista[i], lista[j] = lista[j], lista[i]
			i++
		}
	}
	lista[i], lista[ultimo] = lista[ultimo], lista[i]
	return i // el sitio del pivote
}

func ordenar(lista []int) {
	if len(lista) < 2 {
		return
	}
	p := particion(lista)
	ordenar(lista[:p]) // un trozo del mismo arreglo, sin copiar
	ordenar(lista[p+1:])
}
// @fin

func main() {
	lista := []int{6, 2, 8, 1, 7, 3, 4}
	ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
