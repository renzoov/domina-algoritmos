package main

import (
	"cmp"
	"fmt"
	"slices"
)

// @mostrar
type Punto struct{ x, y int }

func cruz(a, b, c Punto) int { return (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x) }

func media(orden []Punto) []Punto {
	m := []Punto{}
	for _, p := range orden {
		for len(m) > 1 && cruz(m[len(m)-2], m[len(m)-1], p) <= 0 {
			m = m[:len(m)-1] // el último se quedaba hacia dentro
		}
		m = append(m, p)
	}
	return m[:len(m)-1] // la punta la pone la otra media
}

func envolvente(puntos []Punto) []Punto {
	ps := slices.Clone(puntos)
	slices.SortFunc(ps, func(a, b Punto) int { return cmp.Or(a.x-b.x, a.y-b.y) }) // de izquierda a derecha
	if len(ps) < 3 {
		return ps
	}
	abajo := media(ps)
	slices.Reverse(ps)
	return append(abajo, media(ps)...) // la de abajo y la de arriba
}
// @fin

func main() {
	for i, p := range envolvente([]Punto{{0, 1}, {1, 4}, {2, 0}, {2, 2}, {4, 2}, {5, 4}, {6, 1}}) {
		if i > 0 {
			fmt.Print(" ")
		}
		fmt.Printf("%d,%d", p.x, p.y)
	}
	fmt.Println()
}
