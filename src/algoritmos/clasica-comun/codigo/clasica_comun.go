package main

import "fmt"

// @mostrar
func comun(a, b string) int {
	t := make([][]int, len(a)+1) // t[f][c]: f letras de a, c de b
	t[0] = make([]int, len(b)+1)
	for f := 1; f <= len(a); f++ {
		t[f] = make([]int, len(b)+1)
		for c := 1; c <= len(b); c++ {
			if a[f-1] == b[c-1] {
				t[f][c] = t[f-1][c-1] + 1 // la misma letra: se aprovecha
			} else {
				t[f][c] = max(t[f-1][c], t[f][c-1]) // se descarta una u otra
			}
		}
	}
	return t[len(a)][len(b)]
}
// @fin

func main() {
	fmt.Println(comun("GASTO", "GATOS"))
}
