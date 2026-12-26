package main

import "fmt"

// @mostrar
func buscar(texto, patron string) []int {
	n, m := len(texto), len(patron)
	var donde []int
	for i := 0; i+m <= n; i++ { // cada comienzo posible
		j := 0
		for j < m && texto[i+j] == patron[j] {
			j++ // otra letra que coincide
		}
		if j == m { // coincidieron todas
			donde = append(donde, i)
		}
	}
	return donde
}
// @fin

func main() {
	d := buscar("banana", "ana")
	fmt.Println(d[0], d[1])
}
