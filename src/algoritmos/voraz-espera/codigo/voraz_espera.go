package main

import "fmt"

// @mostrar
func espera(minutos []int) int {
	total, reloj := 0, 0
	for _, m := range minutos {
		total += reloj // lo que ha esperado esta persona
		reloj += m
	}
	return total
}
// @fin

func main() {
	xs := []int{6, 1, 4, 2}
	ys := []int{1, 2, 4, 6}
	fmt.Println(espera(xs))
	fmt.Println(espera(ys))
}
