package main

import (
	"fmt"
	"slices"
)

// @mostrar
func comparaciones(lista []int, alAzar bool) int {
	xs := slices.Clone(lista)
	semilla, cuenta := 2026, 0
	pendientes := [][2]int{{0, len(xs) - 1}} // una pila en vez de recursión: aquí se haría muy honda
	for len(pendientes) > 0 {
		a, b := pendientes[len(pendientes)-1][0], pendientes[len(pendientes)-1][1]
		pendientes = pendientes[:len(pendientes)-1]
		if a >= b {
			continue
		}
		if alAzar {
			semilla = semilla * 48271 % 2147483647
			j := a + semilla%(b-a+1) // cualquiera del tramo, al final
			xs[j], xs[b] = xs[b], xs[j]
		}
		corte := a
		for i := a; i < b; i++ {
			cuenta++
			if xs[i] < xs[b] {
				xs[i], xs[corte] = xs[corte], xs[i]
				corte++
			}
		}
		xs[corte], xs[b] = xs[b], xs[corte]
		pendientes = append(pendientes, [2]int{a, corte - 1}, [2]int{corte + 1, b})
	}
	return cuenta
}
// @fin

func main() {
	xs := make([]int, 1000)
	for i := range xs {
		xs[i] = i
	}
	fmt.Println(comparaciones(xs, false), comparaciones(xs, true))
}
