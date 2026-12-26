package main

import "fmt"

// @mostrar
func cuantos(xs []int, k int) int {
	vistos := map[int]int{0: 1} // antes de empezar, la suma es 0
	suma, total := 0, 0
	for _, x := range xs {
		suma += x
		total += vistos[suma-k] // comienzos que dejan justo k
		vistos[suma]++
	}
	return total
}
// @fin

func main() {
	fmt.Println(cuantos([]int{2, 3, -1, 4, 1, -2}, 4))
}
