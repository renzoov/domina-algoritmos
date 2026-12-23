package main

import "fmt"

// @mostrar
func sinPareja(xs []int) int {
	r := 0
	for _, x := range xs {
		r ^= x // los iguales se anulan
	}
	return r
}
// @fin

func main() {
	xs := []int{4, 7, 9, 7, 4}
	fmt.Println(sinPareja(xs))
}
