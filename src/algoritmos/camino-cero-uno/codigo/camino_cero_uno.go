package main

import "fmt"

// @mostrar
func romper(mapa []string) int {
	filas, columnas := len(mapa), len(mapa[0])
	rotos := map[[2]int]int{{0, 0}: 0}
	// Sin cola de dos puntas: una lista para este costo y otra para el siguiente
	ahora, despues := [][2]int{{0, 0}}, [][2]int{}
	for len(ahora) > 0 {
		for len(ahora) > 0 {
			p := ahora[len(ahora)-1]
			ahora = ahora[:len(ahora)-1]
			f, c := p[0], p[1]
			for _, v := range [][2]int{{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}} {
				if v[0] < 0 || v[0] >= filas || v[1] < 0 || v[1] >= columnas {
					continue
				}
				muro := 0
				if mapa[v[0]][v[1]] == '#' {
					muro = 1
				}
				if antes, visto := rotos[v]; visto && rotos[p]+muro >= antes {
					continue
				}
				rotos[v] = rotos[p] + muro
				if muro == 1 {
					despues = append(despues, v) // cuesta 1: después
				} else {
					ahora = append(ahora, v) // gratis: ahora
				}
			}
		}
		ahora, despues = despues, nil
	}
	return rotos[[2]int{filas - 1, columnas - 1}]
}
// @fin

func main() {
	m := []string{"..#..#", "#.#.#.", "####..", "..#.##", "#...#."}
	fmt.Println(romper(m))
}
