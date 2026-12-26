package main

import "fmt"

// @mostrar
func masAgua(paredes []int) int {
	i, j, mejor := 0, len(paredes)-1, 0
	for i < j {
		baja := min(paredes[i], paredes[j]) // el agua llega a la más baja
		mejor = max(mejor, baja*(j-i))
		if paredes[i] < paredes[j] {
			i++ // la baja ya no puede dar más
		} else {
			j--
		}
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(masAgua([]int{3, 7, 2, 5, 4, 6, 1}))
}
