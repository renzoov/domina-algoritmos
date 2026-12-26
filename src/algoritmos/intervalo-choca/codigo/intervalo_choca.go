package main

import (
	"cmp"
	"fmt"
	"slices"
)

// @mostrar
type Cita struct{ desde, hasta int }

func primerChoque(citas []Cita) (a, b Cita, hay bool) {
	orden := slices.SortedFunc(slices.Values(citas), func(a, b Cita) int {
		return cmp.Compare(a.desde, b.desde) // por la hora de empezar
	})
	for i := 1; i < len(orden); i++ { // basta con las vecinas
		if orden[i].desde < orden[i-1].hasta { // empieza antes de que acabe la otra
			return orden[i-1], orden[i], true
		}
	}
	return
}
// @fin

func main() {
	if a, b, hay := primerChoque([]Cita{{9, 10}, {13, 15}, {10, 12}, {14, 16}, {17, 18}}); hay {
		fmt.Printf("%d-%d %d-%d\n", a.desde, a.hasta, b.desde, b.hasta)
	} else {
		fmt.Println("ninguna")
	}
}
