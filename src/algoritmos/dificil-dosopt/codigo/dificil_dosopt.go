package main

import (
	"fmt"
	"slices"
)

// @mostrar
type P struct{ x, y int }

func tramo(p, q P) int { // calles en cuadrícula
	return max(p.x-q.x, q.x-p.x) + max(p.y-q.y, q.y-p.y)
}

func largo(ruta []P) int { // ida y vuelta
	s := 0
	for i, p := range ruta {
		s += tramo(p, ruta[(i+1)%len(ruta)])
	}
	return s
}

func aLaMasCercana(paradas []P) []P {
	ruta := slices.Clone(paradas)
	for i := 1; i < len(ruta); i++ { // de las que quedan, la más cercana pasa a ser la siguiente
		for j := i + 1; j < len(ruta); j++ {
			if tramo(ruta[i-1], ruta[j]) < tramo(ruta[i-1], ruta[i]) {
				ruta[i], ruta[j] = ruta[j], ruta[i]
			}
		}
	}
	return ruta
}

func mejora(ruta []P) []P {
	for sigue := true; sigue; { // hasta que ningún cambio ayude
		sigue = false
		for i := 1; i < len(ruta)-1; i++ {
			for j := i + 1; j < len(ruta); j++ {
				otra := slices.Clone(ruta)
				slices.Reverse(otra[i : j+1]) // un trozo, al revés
				if largo(otra) < largo(ruta) {
					ruta, sigue = otra, true
				}
			}
		}
	}
	return ruta
}
// @fin

func main() {
	ruta := aLaMasCercana([]P{{4, 4}, {9, 3}, {5, 1}, {0, 2}, {3, 1}, {6, 2}, {6, 1}, {5, 0}})
	fmt.Println(largo(ruta), largo(mejora(ruta)))
}
