package main

import "fmt"

// @mostrar
func mochila(cajas [][]int, caben int) int { // cada caja: {kilos, valor}
	arriba := make([]int, caben+1) // sin cajas, todo vale 0
	for _, caja := range cajas {
		kilos, valor := caja[0], caja[1]
		fila := make([]int, caben+1)
		for c := range fila {
			fila[c] = arriba[c] // sin esta caja
			if kilos <= c {
				fila[c] = max(fila[c], valor+arriba[c-kilos]) // con ella
			}
		}
		arriba = fila // la siguiente solo mira esta
	}
	return arriba[caben]
}
// @fin

func main() {
	cs := [][]int{{1, 1}, {3, 4}, {4, 5}, {5, 7}}
	fmt.Println(mochila(cs, 7))
}
