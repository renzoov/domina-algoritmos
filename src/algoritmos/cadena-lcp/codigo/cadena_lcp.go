package main

import (
	"fmt"
	"strings"
)

// @mostrar
func lcp(t string, sufijos []int) []int {
	n, h := len(t), 0
	puesto, res := make([]int, n), make([]int, n)
	for k, i := range sufijos {
		puesto[i] = k // en qué puesto quedó el sufijo i
	}
	for i := range n { // en el orden del texto, no en el del arreglo
		if puesto[i] == 0 {
			h = 0 // el primero no tiene anterior
			continue
		}
		j := sufijos[puesto[i]-1] // el sufijo que va justo antes
		for i+h < n && j+h < n && t[i+h] == t[j+h] {
			h++
		}
		res[puesto[i]] = h
		h = max(0, h-1) // el siguiente comparte, como mínimo, una menos
	}
	return res
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(lcp("banana", []int{5, 3, 1, 0, 4, 2})), "[]"))
}
