package main

import (
	"fmt"
	"strings"
)

// @mostrar
func kMayores(xs []int, k int) []int {
	m := append([]int{}, xs[:k]...) // los k primeros, en un montículo de mínimos
	for i := k/2 - 1; i >= 0; i-- {
		hundir(m, i)
	}
	for _, x := range xs[k:] {
		if x > m[0] { // gana al peor de los elegidos
			m[0] = x
			hundir(m, 0)
		}
	}
	return m
}

func hundir(m []int, i int) {
	for 2*i+1 < len(m) {
		h := 2*i + 1
		if h+1 < len(m) && m[h+1] < m[h] {
			h++
		}
		if m[i] <= m[h] {
			break
		}
		m[i], m[h] = m[h], m[i]
		i = h
	}
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(kMayores([]int{5, 2, 9, 4, 7, 1, 8}, 3)), "[]"))
}
