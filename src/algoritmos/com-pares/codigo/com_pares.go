package main

import "fmt"

// @mostrar
func pares(numeros []int, k int) int {
	vistos := make([]int, k) // cuántos han pasado con cada resto
	total := 0
	for _, x := range numeros {
		r := x % k
		total += vistos[(k-r)%k] // los que completan a x
		vistos[r]++
	}
	return total
}
// @fin

func main() {
	fmt.Println(pares([]int{3, 1, 4, 1, 5, 9, 2, 6}, 5))
	muchos := []int{}
	for x := 1; x <= 200000; x++ {
		muchos = append(muchos, x)
	}
	fmt.Println(pares(muchos, 5))
}
