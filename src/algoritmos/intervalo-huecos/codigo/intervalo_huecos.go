package main

import (
	"cmp"
	"fmt"
	"slices"
)

// @mostrar
type Rato struct{ desde, hasta int }

func huecos(agendas [][]Rato) []Rato {
	todas := slices.Concat(agendas...) // juntas y en orden
	slices.SortFunc(todas, func(a, b Rato) int { return cmp.Compare(a.desde, b.desde) })
	var libres []Rato
	ocupado := todas[0].hasta // hasta qué hora hay alguien ocupado
	for _, r := range todas {
		if r.desde > ocupado {
			libres = append(libres, Rato{ocupado, r.desde}) // nadie hasta aquí: hueco
		}
		ocupado = max(ocupado, r.hasta) // el máximo: puede acabar antes
	}
	return libres
}
// @fin

func main() {
	for i, r := range huecos([][]Rato{{{1, 3}, {6, 7}}, {{2, 4}}, {{2, 5}, {9, 12}}}) {
		if i > 0 {
			fmt.Print(" ")
		}
		fmt.Printf("%d-%d", r.desde, r.hasta)
	}
	fmt.Println()
}
