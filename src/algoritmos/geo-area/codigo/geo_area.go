package main

import "fmt"

// @mostrar
type Punto struct{ x, y int }

func area(figura []Punto) float64 {
	doble := 0
	a := figura[len(figura)-1]
	for _, b := range figura {
		doble += a.x*b.y - a.y*b.x // el triángulo con el origen, con su signo
		a = b
	}
	return float64(max(doble, -doble)) / 2
}
// @fin

func main() {
	fmt.Println(area([]Punto{{0, 0}, {5, 1}, {3, 4}, {1, 4}}))
}
