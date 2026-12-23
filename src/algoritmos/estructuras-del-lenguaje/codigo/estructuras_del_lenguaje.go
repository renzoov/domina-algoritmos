package main

import (
	"fmt"
	"slices"
	"strings"
)

func main() {
	// @mostrar
	// Slice: arreglo dinámico
	lista := []int{5, 2, 9}
	lista = append(lista, 4)
	slices.Sort(lista) // 2 4 5 9

	// Pila: un slice, por el final
	pila := []int{1, 2}
	cima := pila[len(pila)-1] // 2
	pila = pila[:len(pila)-1]

	// Cola: un slice, por el principio
	cola := []int{1, 2}
	primero := cola[0] // 1
	cola = cola[1:]

	// Conjunto: un mapa sin valores
	conjunto := map[int]struct{}{}
	for _, n := range []int{1, 2, 2, 3} {
		conjunto[n] = struct{}{}
	}
	distintos := len(conjunto) // 3

	// Mapa: de llave a valor
	mapa := map[string]int{}
	for _, palabra := range []string{"sol", "mar", "sol"} {
		mapa[palabra]++
	}
	veces := mapa["sol"] // 2
	// @fin
	_, _ = pila, cola
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
	fmt.Println(cima)
	fmt.Println(primero)
	fmt.Println(distintos)
	fmt.Println(veces)
}
