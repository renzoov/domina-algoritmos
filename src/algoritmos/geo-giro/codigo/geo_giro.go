package main

import "fmt"

// @mostrar
type Punto struct{ x, y int }

func giro(a, b, c Punto) string {
	cruz := (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x)
	switch {
	case cruz > 0:
		return "izquierda"
	case cruz < 0:
		return "derecha"
	}
	return "recto"
}
// @fin

func main() {
	o, b := Punto{0, 0}, Punto{4, 1}
	fmt.Println(giro(o, b, Punto{5, 4}), giro(o, b, Punto{6, 0}), giro(o, Punto{2, 1}, Punto{6, 3}))
}
