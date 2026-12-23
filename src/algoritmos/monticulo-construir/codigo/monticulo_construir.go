package main

import (
	"fmt"
	"strings"
)

// @mostrar
func construir(xs []int) {
	// Las hojas ya cumplen: se empieza por el último padre
	for i := len(xs)/2 - 1; i >= 0; i-- {
		hundir(xs, i)
	}
}

func hundir(xs []int, i int) {
	n := len(xs)
	for 2*i+1 < n {
		h := 2*i + 1
		if h+1 < n && xs[h+1] < xs[h] {
			h++
		}
		if xs[i] <= xs[h] {
			break
		}
		xs[i], xs[h] = xs[h], xs[i]
		i = h
	}
}
// @fin

func main() {
	xs := []int{9, 7, 5, 3, 8, 2, 1}
	construir(xs)
	fmt.Println(strings.Trim(fmt.Sprint(xs), "[]"))
}
