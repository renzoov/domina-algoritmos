package main

import "fmt"

// @mostrar
type ArbolSuma struct {
	n int
	t []int
}

func nuevoArbolSuma(xs []int) *ArbolSuma {
	s := &ArbolSuma{len(xs), make([]int, 4*len(xs))}
	s.construye(xs, 1, 0, s.n-1)
	return s
}

// El nodo i resume de x a y
func (s *ArbolSuma) construye(xs []int, i, x, y int) {
	if x == y {
		s.t[i] = xs[x]
		return
	}
	m := (x + y) / 2
	s.construye(xs, 2*i, x, m)
	s.construye(xs, 2*i+1, m+1, y)
	s.t[i] = s.t[2*i] + s.t[2*i+1]
}

func (s *ArbolSuma) suma(a, b int) int { return s.pide(a, b, 1, 0, s.n-1) }

func (s *ArbolSuma) pide(a, b, i, x, y int) int {
	if y < a || b < x { // fuera del todo
		return 0
	}
	if a <= x && y <= b { // dentro del todo
		return s.t[i]
	}
	m := (x + y) / 2 // a medias: bajar
	return s.pide(a, b, 2*i, x, m) + s.pide(a, b, 2*i+1, m+1, y)
}

func (s *ArbolSuma) cambia(p, v int) { s.pon(p, v, 1, 0, s.n-1) }

func (s *ArbolSuma) pon(p, v, i, x, y int) {
	if x == y {
		s.t[i] = v
		return
	}
	m := (x + y) / 2
	if p <= m {
		s.pon(p, v, 2*i, x, m)
	} else {
		s.pon(p, v, 2*i+1, m+1, y)
	}
	s.t[i] = s.t[2*i] + s.t[2*i+1] // rehacer al volver
}
// @fin

func main() {
	t := nuevoArbolSuma([]int{3, 1, 4, 1, 5, 9, 2, 6})
	fmt.Println(t.suma(2, 6))
	t.cambia(4, 0)
	fmt.Println(t.suma(2, 6))
}
