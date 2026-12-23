package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func baraja(xs []int, semilla int) []int { // en tu código: rand.Shuffle, de math/rand/v2
	xs = slices.Clone(xs)
	for i := len(xs) - 1; i > 0; i-- { // del final al principio
		semilla = semilla * 48271 % 2147483647 // el siguiente número
		j := semilla % (i + 1)                 // un puesto de 0 a i
		xs[i], xs[j] = xs[j], xs[i]
	}
	return xs
}
// @fin

func main() {
	xs := []int{1, 2, 3, 4, 5, 6}
	fmt.Println(strings.Trim(fmt.Sprint(baraja(xs, 2026)), "[]"))
}
