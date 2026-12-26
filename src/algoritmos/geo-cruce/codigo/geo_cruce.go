package main

import (
	"cmp"
	"fmt"
)

// @mostrar
type Punto struct{ x, y int }

func lado(a, b, c Punto) int { // 1 izquierda, -1 derecha, 0 en la recta
	return cmp.Compare((b.x-a.x)*(c.y-a.y), (b.y-a.y)*(c.x-a.x))
}

func dentro(a, b, p Punto) bool { // p ya está en la recta: ¿cae entre a y b?
	return min(a.x, b.x) <= p.x && p.x <= max(a.x, b.x) && min(a.y, b.y) <= p.y && p.y <= max(a.y, b.y)
}

func seCruzan(a, b, c, d Punto) bool {
	l1, l2, l3, l4 := lado(a, b, c), lado(a, b, d), lado(c, d, a), lado(c, d, b)
	if l1 != l2 && l3 != l4 {
		return true // cada uno separa las puntas del otro
	}
	return l1 == 0 && dentro(a, b, c) || l2 == 0 && dentro(a, b, d) ||
		l3 == 0 && dentro(c, d, a) || l4 == 0 && dentro(c, d, b)
}
// @fin

func main() {
	di := map[bool]string{true: "si", false: "no"}
	o := Punto{0, 0}
	fmt.Println(di[seCruzan(o, Punto{6, 4}, Punto{1, 4}, Punto{5, 0})], di[seCruzan(o, Punto{2, 4}, Punto{3, 0}, Punto{6, 1})], di[seCruzan(o, Punto{4, 2}, Punto{4, 2}, Punto{6, 0})])
}
