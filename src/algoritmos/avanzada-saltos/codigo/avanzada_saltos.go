package main

import "fmt"

// @mostrar
func saltos(premios []int, k int) int {
	d := make([]int, len(premios)) // d[i]: lo mejor al llegar a i
	var cola []int                 // posiciones, de mejor a peor
	for i, premio := range premios {
		if len(cola) > 0 && cola[0] < i-k {
			cola = cola[1:] // se quedó demasiado atrás
		}
		d[i] = premio
		if len(cola) > 0 {
			d[i] += d[cola[0]]
		}
		for len(cola) > 0 && d[cola[len(cola)-1]] <= d[i] {
			cola = cola[:len(cola)-1] // nunca volverá a ganar
		}
		cola = append(cola, i)
	}
	return d[len(d)-1]
}
// @fin

func main() {
	xs := []int{2, -1, -4, 3, -2, -5, 4}
	fmt.Println(saltos(xs, 3))
}
