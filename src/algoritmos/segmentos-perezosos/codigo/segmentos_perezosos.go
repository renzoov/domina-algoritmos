package main

import "fmt"

// @mostrar
type ArbolPerezoso struct {
	n    int
	t    []int // sumas, ya al día
	pend []int // lo que falta pasar a los hijos
}

func nuevoArbolPerezoso(xs []int) *ArbolPerezoso {
	n := len(xs)
	s := &ArbolPerezoso{n, make([]int, 4*n), make([]int, 4*n)}
	for p, v := range xs {
		s.agrega(p, p, v)
	}
	return s
}

func (s *ArbolPerezoso) aplica(i, largo, d int) {
	s.t[i] += d * largo
	s.pend[i] += d
}

// Repartir lo pendiente
func (s *ArbolPerezoso) baja(i, x, m, y int) {
	s.aplica(2*i, m-x+1, s.pend[i])
	s.aplica(2*i+1, y-m, s.pend[i])
	s.pend[i] = 0
}

func (s *ArbolPerezoso) agrega(a, b, d int) { s.pon(a, b, d, 1, 0, s.n-1) }

func (s *ArbolPerezoso) pon(a, b, d, i, x, y int) {
	if y < a || b < x {
		return
	}
	if a <= x && y <= b { // dentro del todo: apuntar y parar
		s.aplica(i, y-x+1, d)
		return
	}
	m := (x + y) / 2
	s.baja(i, x, m, y)
	s.pon(a, b, d, 2*i, x, m)
	s.pon(a, b, d, 2*i+1, m+1, y)
	s.t[i] = s.t[2*i] + s.t[2*i+1]
}

func (s *ArbolPerezoso) suma(a, b int) int { return s.pide(a, b, 1, 0, s.n-1) }

func (s *ArbolPerezoso) pide(a, b, i, x, y int) int {
	if y < a || b < x {
		return 0
	}
	if a <= x && y <= b {
		return s.t[i]
	}
	m := (x + y) / 2
	s.baja(i, x, m, y) // antes de mirar a los hijos
	return s.pide(a, b, 2*i, x, m) + s.pide(a, b, 2*i+1, m+1, y)
}
// @fin

func main() {
	t := nuevoArbolPerezoso([]int{3, 1, 4, 1, 5, 9, 2, 6})
	t.agrega(0, 3, 10)
	fmt.Println(t.suma(2, 5))
	t.agrega(2, 7, 1)
	fmt.Println(t.suma(0, 7))
}
