package main

import "fmt"

// @mostrar
func mochila(cajas [][]int, caben int) int { // {valor, kilos}, de más a menos valor por kilo
	mejor := 0
	techo := func(k, valor, quedan int) float64 { // lo máximo, si se pudieran partir
		for _, c := range cajas[k:] {
			if c[1] > quedan {
				return float64(valor) + float64(c[0]*quedan)/float64(c[1])
			}
			valor += c[0]
			quedan -= c[1]
		}
		return float64(valor)
	}
	var probar func(k, valor, quedan int)
	probar = func(k, valor, quedan int) {
		mejor = max(mejor, valor)
		if techo(k, valor, quedan) <= float64(mejor) {
			return // ni con suerte mejora: se corta
		}
		v, kilos := cajas[k][0], cajas[k][1]
		if kilos <= quedan {
			probar(k+1, valor+v, quedan-kilos) // con la caja
		}
		probar(k+1, valor, quedan) // sin la caja
	}
	probar(0, 0, caben)
	return mejor
}
// @fin

func main() {
	cs := [][]int{{40, 2}, {60, 4}, {50, 5}, {18, 6}}
	fmt.Println(mochila(cs, 10))
}
