package main

import (
	"fmt"
	"slices"
)

// @mostrar
type ArbolIntervalos struct {
	c    [][]int // por inicio
	tope []int   // el final más tardío del subárbol
}

func nuevoArbolIntervalos(citas [][]int) *ArbolIntervalos {
	c := slices.Clone(citas)
	slices.SortFunc(c, func(p, q []int) int { return p[0] - q[0] })
	t := &ArbolIntervalos{c, make([]int, len(c))}
	t.prepara(0, len(c)-1)
	return t
}

// La raíz del tramo es el medio
func (t *ArbolIntervalos) prepara(x, y int) int {
	if x > y {
		return -1 << 62
	}
	m := (x + y) / 2
	t.tope[m] = max(t.c[m][1], t.prepara(x, m-1), t.prepara(m+1, y))
	return t.tope[m]
}

func (t *ArbolIntervalos) chocan(a, b int) int { return t.cuenta(a, b, 0, len(t.c)-1) }

func (t *ArbolIntervalos) cuenta(a, b, x, y int) int {
	if x > y {
		return 0
	}
	m := (x + y) / 2
	if t.tope[m] < a { // aquí todo acaba antes
		return 0
	}
	n := t.cuenta(a, b, x, m-1)
	if t.c[m][0] <= b { // si no, a la derecha tampoco
		if t.c[m][1] >= a {
			n++
		}
		n += t.cuenta(a, b, m+1, y)
	}
	return n
}
// @fin

func main() {
	t := nuevoArbolIntervalos([][]int{{1, 3}, {2, 8}, {5, 6}, {7, 12}, {10, 11}, {14, 15}})
	fmt.Println(t.chocan(6, 7))
	fmt.Println(t.chocan(4, 4))
	fmt.Println(t.chocan(13, 13))
}
