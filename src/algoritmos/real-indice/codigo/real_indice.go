package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
type Entrada struct {
	ciudad string
	edad   int
	fila   int
}

func compara(a, b Entrada) int { // por ciudad y luego por edad
	return cmp.Or(cmp.Compare(a.ciudad, b.ciudad), cmp.Compare(a.edad, b.edad), cmp.Compare(a.fila, b.fila))
}

func busca(indice []Entrada, ciudad string, desde, hasta int) (filas []int, miradas int) {
	i, _ := slices.BinarySearchFunc(indice, Entrada{ciudad, desde, -1}, compara) // salta al primero que puede valer
	for _, e := range indice[i:] {
		miradas++
		if e.ciudad != ciudad || e.edad > hasta {
			break // todo lo demás ya queda fuera
		}
		filas = append(filas, e.fila)
	}
	return
}
// @fin

func main() {
	indice := []Entrada{{"Lima", 35, 0}, {"Quito", 28, 1}, {"Lima", 52, 2}, {"Bogota", 40, 3},
		{"Lima", 30, 4}, {"Quito", 33, 5}, {"Lima", 19, 6}, {"Bogota", 25, 7}}
	slices.SortFunc(indice, compara)
	filas, miradas := busca(indice, "Lima", 30, 40)
	fmt.Println(strings.Trim(fmt.Sprint(filas), "[]"))
	fmt.Println(miradas)
}
