package main

import "fmt"

// @mostrar
func menosCuentas(lados []int) int { // la matriz i mide lados[i] × lados[i + 1]
	n := len(lados) - 1
	d := make([][]int, n) // d[i][j]: multiplicar de la i a la j
	for i := range d {
		d[i] = make([]int, n)
	}
	for largo := 2; largo <= n; largo++ { // primero los tramos cortos
		for i := 0; i+largo <= n; i++ {
			j := i + largo - 1
			for k := i; k < j; k++ { // k: dónde va la última multiplicación
				cuentas := d[i][k] + d[k+1][j] + lados[i]*lados[k+1]*lados[j+1]
				if k == i || cuentas < d[i][j] {
					d[i][j] = cuentas
				}
			}
		}
	}
	return d[0][n-1]
}
// @fin

func main() {
	ls := []int{10, 20, 5, 30, 6}
	fmt.Println(menosCuentas(ls))
}
