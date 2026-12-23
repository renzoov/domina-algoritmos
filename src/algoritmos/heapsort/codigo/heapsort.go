package main

import (
	"fmt"
	"strings"
)

// @mostrar
func heapsort(xs []int) {
	n := len(xs)
	for i := n/2 - 1; i >= 0; i-- {
		hundir(xs, i, n) // montículo de máximos
	}
	for fin := n - 1; fin > 0; fin-- {
		xs[0], xs[fin] = xs[fin], xs[0] // el mayor, a su sitio
		hundir(xs, 0, fin)              // solo hasta fin
	}
}

func hundir(xs []int, i, n int) {
	for 2*i+1 < n {
		h := 2*i + 1
		if h+1 < n && xs[h+1] > xs[h] {
			h++ // el mayor de los dos hijos
		}
		if xs[i] >= xs[h] {
			break
		}
		xs[i], xs[h] = xs[h], xs[i]
		i = h
	}
}
// @fin

func main() {
	xs := []int{5, 9, 3, 7, 1, 8}
	heapsort(xs)
	fmt.Println(strings.Trim(fmt.Sprint(xs), "[]"))
}
