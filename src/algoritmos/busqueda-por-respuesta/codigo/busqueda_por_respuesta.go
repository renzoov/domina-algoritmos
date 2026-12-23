package main

import (
	"fmt"
	"slices"
)

// @mostrar
func horasCon(pilas []int, k int) int {
	total := 0
	for _, p := range pilas {
		total += (p + k - 1) / k // redondea hacia arriba
	}
	return total
}

func platosPorHora(pilas []int, horas int) int {
	izq, der := 1, slices.Max(pilas)
	for izq <= der {
		k := izq + (der-izq)/2
		if horasCon(pilas, k) <= horas {
			der = k - 1 // llega: prueba con menos
		} else {
			izq = k + 1 // no llega: hace falta más
		}
	}
	return izq
}
// @fin

func main() {
	pilas := []int{3, 6, 7, 10}
	fmt.Println(platosPorHora(pilas, 8))
	fmt.Println(platosPorHora(pilas, 4))
}
