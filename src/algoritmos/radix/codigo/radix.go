package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func porCifra(lista []int, lugar int) []int {
	var inicio [11]int
	for _, x := range lista {
		inicio[x/lugar%10+1]++
	}
	for c := 1; c <= 10; c++ {
		inicio[c] += inicio[c-1] // dónde empieza cada cifra
	}
	sale := make([]int, len(lista))
	for _, x := range lista {
		c := x / lugar % 10
		sale[inicio[c]] = x
		inicio[c]++
	}
	return sale
}

func ordenar(lista []int) []int {
	mayor := slices.Max(lista)
	for lugar := 1; mayor >= lugar; lugar *= 10 { // unidades, decenas…
		lista = porCifra(lista, lugar)
	}
	return lista
}
// @fin

func main() {
	lista := []int{170, 45, 75, 90, 2, 24, 66}
	lista = ordenar(lista)
	fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
}
