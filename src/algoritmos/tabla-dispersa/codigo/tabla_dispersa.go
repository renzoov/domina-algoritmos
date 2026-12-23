package main

import (
	"fmt"
	"math/bits"
)

// @mostrar
type TablaDispersa struct{ t [][]int } // t[k][i]: mínimo de 2^k desde i

func nuevoTablaDispersa(xs []int) *TablaDispersa {
	t := [][]int{xs}
	for w := 1; 2*w <= len(xs); w *= 2 {
		u, fila := t[len(t)-1], make([]int, len(xs)-2*w+1)
		for i := range fila {
			fila[i] = min(u[i], u[i+w])
		}
		t = append(t, fila)
	}
	return &TablaDispersa{t}
}

func (s *TablaDispersa) minimo(a, b int) int {
	k := bits.Len(uint(b-a+1)) - 1 // la mayor potencia que cabe
	return min(s.t[k][a], s.t[k][b-(1<<k)+1])
}
// @fin

func main() {
	t := nuevoTablaDispersa([]int{5, 2, 4, 7, 1, 3, 6})
	fmt.Println(t.minimo(0, 3))
	fmt.Println(t.minimo(1, 6))
	fmt.Println(t.minimo(2, 3))
}
