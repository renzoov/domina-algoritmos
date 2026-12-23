package main

import "fmt"

// @mostrar
func masBarato(precio [][]int) int {
	d := make([][]int, len(precio)) // d[f][c]: lo mínimo para llegar ahí
	for f, fila := range precio {
		d[f] = make([]int, len(fila))
		for c, p := range fila {
			switch {
			case f == 0 && c == 0: // la salida
				d[f][c] = p
			case f == 0: // solo desde la izquierda
				d[f][c] = p + d[f][c-1]
			case c == 0: // solo desde arriba
				d[f][c] = p + d[f-1][c]
			default:
				d[f][c] = p + min(d[f-1][c], d[f][c-1])
			}
		}
	}
	ultima := d[len(d)-1]
	return ultima[len(ultima)-1]
}
// @fin

func main() {
	t := [][]int{{1, 3, 1, 5}, {2, 8, 1, 2}, {4, 1, 6, 1}}
	fmt.Println(masBarato(t))
}
