package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

// @mostrar
type Pareja struct {
	clave string
	valor int
}

func mapea(texto string) (sale []Pareja) { // una máquina, un texto
	for _, palabra := range strings.Fields(texto) {
		sale = append(sale, Pareja{palabra, 1})
	}
	return
}

func reparte(parejas []Pareja, maquinas int) []map[string][]int {
	cajas := make([]map[string][]int, maquinas)
	for i := range cajas {
		cajas[i] = map[string][]int{}
	}
	for _, p := range parejas {
		n := 0
		for _, letra := range p.clave {
			n += int(letra)
		}
		caja := cajas[n%maquinas] // la misma palabra, a la misma máquina
		caja[p.clave] = append(caja[p.clave], p.valor)
	}
	return cajas
}

func reduce(valores []int) (suma int) { // una máquina, una palabra
	for _, v := range valores {
		suma += v
	}
	return
}

func cuenta(textos []string, maquinas int) map[string]int {
	parejas := []Pareja{}
	for _, t := range textos {
		parejas = append(parejas, mapea(t)...)
	}
	sale := map[string]int{}
	for _, caja := range reparte(parejas, maquinas) {
		for clave, valores := range caja {
			sale[clave] = reduce(valores)
		}
	}
	return sale
}
// @fin

func main() {
	r := cuenta([]string{"sol mar sol", "mar luz", "rio sol mar"}, 2)
	for _, palabra := range slices.Sorted(maps.Keys(r)) {
		fmt.Println(palabra, r[palabra])
	}
}
