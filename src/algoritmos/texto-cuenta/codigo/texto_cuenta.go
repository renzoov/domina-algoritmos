package main

import (
	"cmp"
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func porFrecuencia(texto string) string {
	veces := map[rune]int{}
	var letras []rune
	for _, c := range texto {
		if veces[c] == 0 {
			letras = append(letras, c)
		}
		veces[c]++ // la primera vez, desde 0
	}
	slices.SortFunc(letras, func(x, y rune) int { // más veces primero; si empatan, por letra
		return cmp.Or(veces[y]-veces[x], int(x-y))
	})
	var piezas []string
	for _, c := range letras {
		piezas = append(piezas, fmt.Sprintf("%c%d", c, veces[c]))
	}
	return strings.Join(piezas, " ")
}
// @fin

func main() {
	fmt.Println(porFrecuencia("banana"))
}
