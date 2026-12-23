package main

import "fmt"

// @mostrar
func pasos(red [][]int, a, b int) int {
	if a == b {
		return 0
	}
	dist, otra := map[int]int{a: 0}, map[int]int{b: 0} // lo visto desde cada lado
	capa, capaOtra := []int{a}, []int{b}
	for len(capa) > 0 && len(capaOtra) > 0 {
		if len(capa) > len(capaOtra) { // avanza siempre la más pequeña
			dist, otra = otra, dist
			capa, capaOtra = capaOtra, capa
		}
		var nueva []int
		for _, nodo := range capa {
			for _, v := range red[nodo] {
				if resto, toca := otra[v]; toca { // las dos ondas se tocan
					return dist[nodo] + 1 + resto
				}
				if _, visto := dist[v]; !visto {
					dist[v] = dist[nodo] + 1
					nueva = append(nueva, v)
				}
			}
		}
		capa = nueva
	}
	return -1
}
// @fin

func main() {
	g := [][]int{{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}}
	fmt.Println(pasos(g, 5, 6))
	fmt.Println(pasos(g, 0, 5))
}
