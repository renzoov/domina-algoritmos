package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
type Racha struct{ valor, veces int }

func diferencias(xs []int) []int { // cada uno, menos el anterior
	sale := slices.Clone(xs)
	for i := 1; i < len(xs); i++ {
		sale[i] = xs[i] - xs[i-1]
	}
	return sale
}

func rachas(xs []int) (sale []Racha) {
	for _, x := range xs {
		if n := len(sale); n > 0 && sale[n-1].valor == x {
			sale[n-1].veces++
		} else {
			sale = append(sale, Racha{x, 1})
		}
	}
	return
}

func recupera(rs []Racha) (xs []int) { // al revés, sin perder nada
	va := 0
	for _, r := range rs {
		for range r.veces {
			va += r.valor
			xs = append(xs, va)
		}
	}
	return
}
// @fin

func main() {
	fila := []int{10, 12, 14, 16, 18, 20, 20, 20, 20}
	fmt.Println(len(rachas(fila)))
	rs, sale := rachas(diferencias(fila)), []string{}
	for _, r := range rs {
		sale = append(sale, fmt.Sprintf("%dx%d", r.valor, r.veces))
	}
	fmt.Println(strings.Join(sale, " "))
	if !slices.Equal(recupera(rs), fila) {
		fmt.Println("mal")
	}
}
