package main

import (
	"fmt"
	"math/bits"
)

// @mostrar
type Ancestros struct {
	prof []int
	arr  [][]int // arr[k][v]: subir 2^k
}

// Cada padre va antes que sus hijos
func nuevoAncestros(padres []int) *Ancestros {
	n := len(padres)
	prof, primera := make([]int, n), make([]int, n)
	for v := 1; v < n; v++ {
		prof[v] = prof[padres[v]] + 1
		primera[v] = padres[v]
	}
	arr := [][]int{primera}
	for range bits.Len(uint(n)) {
		u, fila := arr[len(arr)-1], make([]int, n)
		for v := range fila {
			fila[v] = u[u[v]]
		}
		arr = append(arr, fila)
	}
	return &Ancestros{prof, arr}
}

func (t *Ancestros) sube(v, k int) int {
	for j, salto := range t.arr {
		if k>>j&1 == 1 { // el bit j de k es 1
			v = salto[v]
		}
	}
	return v
}

func (t *Ancestros) comun(a, b int) int {
	if t.prof[a] < t.prof[b] {
		a, b = b, a
	}
	a = t.sube(a, t.prof[a]-t.prof[b]) // 1. igualar
	if a == b {
		return a
	}
	for k := len(t.arr) - 1; k >= 0; k-- { // 2. subir sin llegar a juntarse
		if s := t.arr[k]; s[a] != s[b] {
			a, b = s[a], s[b]
		}
	}
	return t.arr[0][a] // 3. el padre
}
// @fin

func main() {
	t := nuevoAncestros([]int{-1, 0, 1, 2, 3, 4, 1, 6, 7})
	fmt.Println(t.comun(5, 8))
	fmt.Println(t.comun(5, 3))
	fmt.Println(t.sube(5, 3))
}
