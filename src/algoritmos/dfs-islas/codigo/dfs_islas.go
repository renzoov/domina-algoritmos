package main

import "fmt"

// @mostrar
func islas(mapa []string) int {
	m := make([][]byte, len(mapa)) // una copia que se puede cambiar
	for f := range mapa {
		m[f] = []byte(mapa[f])
	}
	var inunda func(f, c int)
	inunda = func(f, c int) {
		if f < 0 || f >= len(m) || c < 0 || c >= len(m[f]) || m[f][c] != '#' {
			return
		}
		m[f][c] = '.'
		inunda(f-1, c)
		inunda(f+1, c)
		inunda(f, c-1)
		inunda(f, c+1)
	}
	cuantas := 0
	for f := range m {
		for c := range m[f] {
			if m[f][c] == '#' { // tierra nueva: otra isla
				cuantas++
				inunda(f, c)
			}
		}
	}
	return cuantas
}
// @fin

func main() {
	m := []string{"##..#", "#...#", "..#..", "##.##"}
	fmt.Println(islas(m))
}
