package main

import (
	"fmt"
	"math"
)

// @mostrar
type Punto struct{ x, y int }

func masCercanos(puntos []Punto) int { // conviene barajarlos antes
	mejor := math.MaxInt
	rejilla := map[Punto][]Punto{}
	casilla := func(p Punto) Punto { // el lado es la mejor distancia hasta ahora
		if mejor == math.MaxInt {
			return Punto{}
		}
		lado := math.Sqrt(float64(mejor))
		return Punto{int(math.Floor(float64(p.x) / lado)), int(math.Floor(float64(p.y) / lado))}
	}
	for i, p := range puntos {
		c, d := casilla(p), mejor
		for x := c.x - 1; x <= c.x+1; x++ {
			for y := c.y - 1; y <= c.y+1; y++ {
				for _, q := range rejilla[Punto{x, y}] {
					d = min(d, (p.x-q.x)*(p.x-q.x)+(p.y-q.y)*(p.y-q.y))
				}
			}
		}
		if d == 0 {
			return 0 // dos en el mismo sitio
		}
		if d < mejor { // mejora: rejilla nueva, más fina
			mejor = d
			clear(rejilla)
			for _, q := range puntos[:i] {
				rejilla[casilla(q)] = append(rejilla[casilla(q)], q)
			}
		}
		rejilla[casilla(p)] = append(rejilla[casilla(p)], p)
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(masCercanos([]Punto{{1, 1}, {8, 6}, {3, 7}, {7, 1}, {4, 4}, {5, 3}, {9, 9}}))
}
