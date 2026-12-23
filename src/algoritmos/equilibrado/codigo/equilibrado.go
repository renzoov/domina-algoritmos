package main

import "fmt"

// @mostrar
var pareja = map[rune]rune{')': '(', ']': '[', '}': '{'}

func equilibrado(texto string) bool {
	var pila []rune
	for _, c := range texto {
		if c == '(' || c == '[' || c == '{' {
			pila = append(pila, c)
		} else if abre, cierra := pareja[c]; cierra {
			if len(pila) == 0 || pila[len(pila)-1] != abre {
				return false
			}
			pila = pila[:len(pila)-1]
		}
	}
	return len(pila) == 0
}
// @fin

func main() {
	for _, texto := range []string{"{[()]}", "([)]", "(()", "f(a[0])"} {
		if equilibrado(texto) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
