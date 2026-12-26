package main

import (
	"fmt"
	"strings"
)

// @mostrar
func tabla(p string) []int {
	b := make([]int, len(p)) // b[i]: el borde más largo de p[0..i]
	k := 0
	for i := 1; i < len(p); i++ {
		for k > 0 && p[i] != p[k] {
			k = b[k-1] // no sigue: se prueba un borde más corto
		}
		if p[i] == p[k] {
			k++
		}
		b[i] = k
	}
	return b
}

func buscar(texto, p string) []int {
	b, k := tabla(p), 0 // k: cuántas letras del patrón ya coinciden
	var donde []int
	for i := range len(texto) { // i nunca retrocede
		for k > 0 && texto[i] != p[k] {
			k = b[k-1]
		}
		if texto[i] == p[k] {
			k++
		}
		if k == len(p) {
			donde = append(donde, i-k+1)
			k = b[k-1] // se sigue buscando
		}
	}
	return donde
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(tabla("ABABC")), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(buscar("ABABABC", "ABABC")), "[]"))
}
