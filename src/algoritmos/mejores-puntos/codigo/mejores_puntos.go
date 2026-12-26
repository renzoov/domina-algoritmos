package main

import (
	"fmt"
	"slices"
)

// @mostrar
type Punto struct{ x, y int }

func (p Punto) lejos() int { return p.x*p.x + p.y*p.y } // sin raíz: el orden es el mismo

func cercanos(puntos []Punto, k int) []Punto {
	ps := slices.Clone(puntos)
	desde, hasta := 0, len(ps)-1
	for desde < hasta {
		pivote, corte := ps[hasta].lejos(), desde
		for i := desde; i < hasta; i++ { // los más cercanos que el pivote, delante
			if ps[i].lejos() < pivote {
				ps[i], ps[corte] = ps[corte], ps[i]
				corte++
			}
		}
		ps[corte], ps[hasta] = ps[hasta], ps[corte]
		if corte == k {
			break // delante quedan justo k
		}
		if corte < k {
			desde = corte + 1
		} else {
			hasta = corte - 1
		}
	}
	return ps[:k]
}
// @fin

func main() {
	r := cercanos([]Punto{{3, 3}, {5, -1}, {-2, 4}, {1, 1}, {0, -3}}, 2)
	slices.SortFunc(r, func(a, b Punto) int { return a.x - b.x })
	fmt.Printf("%d,%d %d,%d\n", r[0].x, r[0].y, r[1].x, r[1].y)
}
