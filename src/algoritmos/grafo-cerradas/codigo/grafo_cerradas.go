package main

import "fmt"

// @mostrar
func hunde(m [][]byte, f, c int) {
	if f < 0 || c < 0 || f == len(m) || c == len(m[0]) || m[f][c] != '1' {
		return
	}
	m[f][c] = '0'
	for _, d := range [][2]int{{1, 0}, {-1, 0}, {0, 1}, {0, -1}} {
		hunde(m, f+d[0], c+d[1])
	}
}

func islas(mapa []string, soloInteriores bool) int {
	var m [][]byte // una copia: se va a borrar
	for _, fila := range mapa {
		m = append(m, []byte(fila))
	}
	if soloInteriores { // primero, fuera las que tocan el borde
		for f := range m {
			for c := range m[f] {
				if f == 0 || c == 0 || f == len(m)-1 || c == len(m[f])-1 {
					hunde(m, f, c)
				}
			}
		}
	}
	cuantas := 0
	for f := range m {
		for c := range m[f] {
			if m[f][c] == '1' { // una que no se había visto
				cuantas++
				hunde(m, f, c)
			}
		}
	}
	return cuantas
}
// @fin

func main() {
	mapa := []string{"0000011", "0110001", "0100100", "0000100", "1000000"}
	fmt.Println(islas(mapa, false), islas(mapa, true))
}
