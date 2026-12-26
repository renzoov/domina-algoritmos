package main

import "fmt"

// @mostrar
func pasos(n, i int) int { // el texto son n letras a, sin ninguna b
	cuenta := 0
	for fin := n; fin > i; fin-- { // un a+ desde i: primero, todo lo que pueda; después, una menos
		cuenta += 1 + pasos(n, fin) // otra vuelta del + de fuera; la b nunca aparece
	}
	return cuenta
}
// @fin

func main() {
	for _, n := range []int{5, 10, 20} {
		fmt.Println(pasos(n, 0))
	}
}
