package main

import "fmt"

// @mostrar
func cambios(a, b string) int {
	t := make([][]int, len(a)+1)
	for f := range t {
		t[f] = make([]int, len(b)+1)
		for c := range t[f] {
			switch {
			case f == 0 || c == 0: // los bordes: todo borrar o añadir
				t[f][c] = f + c
			case a[f-1] == b[c-1]: // iguales: gratis
				t[f][c] = t[f-1][c-1]
			default: // cambiar, borrar o añadir
				t[f][c] = 1 + min(t[f-1][c-1], t[f-1][c], t[f][c-1])
			}
		}
	}
	return t[len(a)][len(b)]
}
// @fin

func main() {
	fmt.Println(cambios("CASA", "CALLE"))
	fmt.Println(cambios("PATO", "GATOS"))
}
