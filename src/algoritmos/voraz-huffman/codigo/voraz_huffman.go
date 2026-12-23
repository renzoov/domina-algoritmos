package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
type Grupo struct {
	n      int
	letras []int
}

func huffman(veces []int) []string {
	codigos := make([]string, len(veces))
	var grupos []Grupo
	for i, n := range veces { // cada letra, un grupo
		grupos = append(grupos, Grupo{n, []int{i}})
	}
	for len(grupos) > 1 {
		slices.SortFunc(grupos, func(a, b Grupo) int { return cmp.Compare(a.n, b.n) }) // con un montículo, más rápido
		izq, der := grupos[0], grupos[1] // los dos más pequeños
		for _, i := range izq.letras {
			codigos[i] = "0" + codigos[i]
		}
		for _, i := range der.letras {
			codigos[i] = "1" + codigos[i]
		}
		grupos = append(grupos[2:], Grupo{izq.n + der.n, slices.Concat(izq.letras, der.letras)})
	}
	return codigos
}
// @fin

func main() {
	xs := []int{45, 13, 12, 16, 9, 5}
	fmt.Println(strings.Join(huffman(xs), " "))
}
