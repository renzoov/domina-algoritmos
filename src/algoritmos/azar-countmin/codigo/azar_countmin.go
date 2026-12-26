package main

import (
	"fmt"
	"strings"
)

// @mostrar
func mezcla(texto string) int { // un hash de 31 bits, bien revuelto
	h := 2026
	for _, letra := range texto {
		h = (h*48271 + int(letra)) % 2147483647
	}
	for range 3 {
		h = (h ^ (h >> 15)) * 48271 % 2147483647
	}
	return h
}

var mezclas = [3]int{48271, 69621, 16807}

type CountMin [3][]int

func Nueva(ancho int) (c CountMin) {
	for f := range c {
		c[f] = make([]int, ancho)
	}
	return
}

func (c CountMin) casilla(x string, f int) int { // cada fila mezcla a su manera
	return mezcla(x) * mezclas[f] % 2147483647 % len(c[f])
}

func (c CountMin) Pasa(x string) {
	for f := range c {
		c[f][c.casilla(x, f)]++
	}
}

func (c CountMin) Veces(x string) int { // la que menos se ha mezclado con otros
	return min(c[0][c.casilla(x, 0)], c[1][c.casilla(x, 1)], c[2][c.casilla(x, 2)])
}
// @fin

func main() {
	c := Nueva(6)
	for _, x := range strings.Fields("sol sol mar sol luz mar sol pez rio sol flor mar") {
		c.Pasa(x)
	}
	fmt.Println(c.Veces("sol"), c.Veces("mar"), c.Veces("luz"), c.Veces("nube"))
}
