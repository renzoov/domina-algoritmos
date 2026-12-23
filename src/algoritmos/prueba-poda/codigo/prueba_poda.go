package main

import (
	"fmt"
	"strings"
)

// @mostrar
func grupos(numeros []int, meta int) []int { // todos positivos
	hallados, nodos, total := 0, 0, 0
	for _, x := range numeros {
		total += x
	}
	var probar func(k, suma, resto int)
	probar = func(k, suma, resto int) {
		nodos++
		if suma == meta {
			hallados++
			return
		}
		if suma > meta || suma+resto < meta {
			return // se pasó, o ya no llega: se corta
		}
		x := numeros[k]
		probar(k+1, suma+x, resto-x) // con x
		probar(k+1, suma, resto-x)   // sin x
	}
	probar(0, 0, total)
	return []int{hallados, nodos}
}
// @fin

func main() {
	xs := []int{7, 5, 4, 2}
	fmt.Println(strings.Trim(fmt.Sprint(grupos(xs, 9)), "[]"))
}
