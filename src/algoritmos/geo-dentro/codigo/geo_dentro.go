package main

import "fmt"

// @mostrar
type Punto struct{ x, y float64 }

func dentro(figura []Punto, p Punto) bool {
	esta := false
	a := figura[len(figura)-1]
	for _, b := range figura { // cada lado, de a hasta b
		if (a.y > p.y) != (b.y > p.y) { // el lado pasa por la altura del punto
			corte := a.x + (p.y-a.y)*(b.x-a.x)/(b.y-a.y)
			if p.x < corte {
				esta = !esta // un cruce a la derecha
			}
		}
		a = b
	}
	return esta
}
// @fin

func main() {
	di := map[bool]string{true: "si", false: "no"}
	u := []Punto{{0, 0}, {6, 0}, {6, 5}, {4, 5}, {4, 2}, {2, 2}, {2, 5}, {0, 5}}
	fmt.Println(di[dentro(u, Punto{1, 3})], di[dentro(u, Punto{3, 4})], di[dentro(u, Punto{7, 1})])
}
