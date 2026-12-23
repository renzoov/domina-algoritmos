package main

import "fmt"

// @mostrar
func mochila(cajas [][]int, caben int) int { // una sola fila
	d := make([]int, caben+1)
	for _, caja := range cajas {
		kilos, valor := caja[0], caja[1]
		for c := caben; c >= kilos; c-- { // de derecha a izquierda
			d[c] = max(d[c], valor+d[c-kilos])
		}
	}
	return d[caben]
}

func comun(a, b string) int { // dos filas: la de arriba y la que se escribe
	arriba := make([]int, len(b)+1)
	for i := range len(a) {
		fila := make([]int, len(b)+1)
		for c := 1; c <= len(b); c++ {
			if a[i] == b[c-1] {
				fila[c] = arriba[c-1] + 1
			} else {
				fila[c] = max(arriba[c], fila[c-1])
			}
		}
		arriba = fila
	}
	return arriba[len(b)]
}
// @fin

func main() {
	cs := [][]int{{1, 1}, {3, 4}, {4, 5}, {5, 7}}
	fmt.Println(mochila(cs, 7))
	fmt.Println(comun("GASTO", "GATOS"))
}
