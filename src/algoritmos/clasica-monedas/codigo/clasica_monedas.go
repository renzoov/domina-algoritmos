package main

import "fmt"

// @mostrar
func minimas(monedas []int, total int) int { // -1 si no se puede
	d := make([]int, total+1)
	for i := 1; i <= total; i++ {
		d[i] = total + 1 // hace de «imposible»
		for _, m := range monedas {
			if m <= i {
				d[i] = min(d[i], 1+d[i-m]) // la última moneda fue m
			}
		}
	}
	if d[total] > total {
		return -1
	}
	return d[total]
}

func maneras(monedas []int, total int) int {
	d := make([]int, total+1)
	d[0] = 1
	for _, m := range monedas { // primero las monedas: así 1+3 y 3+1 son la misma
		for i := m; i <= total; i++ {
			d[i] += d[i-m]
		}
	}
	return d[total]
}
// @fin

func main() {
	ms := []int{1, 3, 4}
	fmt.Println(minimas(ms, 6))
	fmt.Println(maneras(ms, 6))
}
