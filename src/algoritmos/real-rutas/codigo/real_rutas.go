package main

import "fmt"

// @mostrar
const nada = 1_000_000_000

func prepara(n int, calles [][3]int) [][]int { // una vez, con calma
	d := make([][]int, n)
	for a := range d {
		d[a] = make([]int, n)
		for b := range d[a] {
			d[a][b] = nada
		}
	}
	for _, c := range calles {
		d[c[0]][c[1]], d[c[1]][c[0]] = c[2], c[2]
	}
	for v := range n { // quita los cruces, del menos al más importante
		for a := v + 1; a < n; a++ {
			for b := v + 1; b < n; b++ {
				d[a][b] = min(d[a][b], d[a][v]+d[v][b]) // y deja un atajo
			}
		}
	}
	return d
}

func sube(d [][]int, desde int) map[int]int { // siempre a cruces más importantes
	km := map[int]int{desde: 0}
	for v := desde; v < len(d); v++ {
		van, hay := km[v]
		if !hay {
			continue
		}
		for w := v + 1; w < len(d); w++ {
			if antes, ya := km[w]; d[v][w] < nada && (!ya || van+d[v][w] < antes) {
				km[w] = van + d[v][w]
			}
		}
	}
	return km
}
// @fin

func main() {
	d := prepara(10, [][3]int{{0, 5, 2}, {5, 1, 3}, {1, 7, 2}, {7, 2, 4}, {2, 8, 1}, {8, 3, 3},
		{3, 6, 2}, {6, 4, 1}, {5, 6, 9}, {4, 9, 2}, {9, 0, 5}, {7, 8, 4}})
	a, b := sube(d, 0), sube(d, 3)
	mejor := nada
	for v, km := range a {
		if otro, esta := b[v]; esta {
			mejor = min(mejor, km+otro) // el mejor encuentro
		}
	}
	fmt.Println(mejor)
	fmt.Println(len(a), len(b))
}
