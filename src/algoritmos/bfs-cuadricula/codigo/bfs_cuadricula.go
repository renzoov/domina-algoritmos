package main

import "fmt"

// @mostrar
func pasos(mapa []string) int {
	filas, columnas := len(mapa), len(mapa[0])
	dist := map[[2]int]int{{0, 0}: 0}
	cola := [][2]int{{0, 0}}
	for i := 0; i < len(cola); i++ {
		f, c := cola[i][0], cola[i][1]
		for _, v := range [][2]int{{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}} {
			x, y := v[0], v[1]
			dentro := x >= 0 && x < filas && y >= 0 && y < columnas
			if !dentro || mapa[x][y] == '#' {
				continue
			}
			if _, visto := dist[v]; !visto {
				dist[v] = dist[cola[i]] + 1
				cola = append(cola, v)
			}
		}
	}
	if d, llega := dist[[2]int{filas - 1, columnas - 1}]; llega {
		return d
	}
	return -1
}
// @fin

func main() {
	m := []string{"..#...", ".#..#.", "...#..", ".#.#..", "...#.."}
	fmt.Println(pasos(m))
}
