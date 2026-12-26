package main

import (
	"fmt"
	"slices"
)

// @mostrar
func gana(apuntes []int, candidato int) bool {
	votos := 0
	for _, suyos := range apuntes {
		if apuntes[candidato] >= suyos { // cada uno vota solo a quien sabe tanto como él
			votos++
		}
	}
	return votos > len(apuntes)/2 // más de la mitad
}

func definitivos(apuntes []int) int { // los que ya tiene la mayoría
	orden := slices.Sorted(slices.Values(apuntes))
	return orden[(len(orden)-1)/2] // de menor a mayor
}
// @fin

func main() {
	apuntes := []int{5, 5, 4, 3, 3}
	di := map[bool]string{true: "si", false: "no"}
	fmt.Println(di[gana(apuntes, 0)], di[gana(apuntes, 4)])
	fmt.Println(definitivos(apuntes))
}
