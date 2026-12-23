package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
type Persona struct {
	nombre, ciudad string
	edad           int
}

func ordenar(gente []Persona) {
	slices.SortStableFunc(gente, func(a, b Persona) int {
		// cmp.Or devuelve el primero que no sea 0
		return cmp.Or(strings.Compare(a.ciudad, b.ciudad), cmp.Compare(b.edad, a.edad))
	})
}
// @fin

func main() {
	gente := []Persona{{"Eva", "Lima", 30}, {"Leo", "Cusco", 25}, {"Ana", "Lima", 41}, {"Sol", "Cusco", 38}}
	ordenar(gente)
	var nombres []string
	for _, p := range gente {
		nombres = append(nombres, p.nombre)
	}
	fmt.Println(strings.Join(nombres, " "))
}
