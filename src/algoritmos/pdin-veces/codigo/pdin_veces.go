package main

import "fmt"

// @mostrar
func formas(a, b string) int {
	t := make([][]int, len(a)+1) // t[f][c]: c letras de b en f de a
	for f := range t {
		t[f] = make([]int, len(b)+1)
		t[f][0] = 1 // el texto vacío: tachándolo todo
	}
	for f := 1; f <= len(a); f++ {
		for c := 1; c <= len(b); c++ {
			t[f][c] = t[f-1][c] // se tacha la última letra de a
			if a[f-1] == b[c-1] {
				t[f][c] += t[f-1][c-1] // o se usa
			}
		}
	}
	return t[len(a)][len(b)]
}
// @fin

func main() {
	fmt.Println(formas("casasa", "casa"))
}
