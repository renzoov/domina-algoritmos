package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func distancias(n int, aristas [][3]int, inicio int) []int {
	const infinito = math.MaxInt
	dist := make([]int, n)
	for i := range dist {
		dist[i] = infinito
	}
	dist[inicio] = 0
	for range n {
		cambia := false
		for _, x := range aristas {
			a, b, peso := x[0], x[1], x[2]
			if dist[a] != infinito && dist[a]+peso < dist[b] {
				dist[b] = dist[a] + peso
				cambia = true
			}
		}
		if !cambia {
			return dist // una ronda sin mejoras: terminado
		}
	}
	return nil // mejora en la ronda n: hay un ciclo negativo
}
// @fin

func main() {
	a := [][3]int{{1, 3, 2}, {2, 1, -3}, {0, 1, 4}, {0, 2, 5}}
	fmt.Println(strings.Trim(fmt.Sprint(distancias(4, a, 0)), "[]"))
}
