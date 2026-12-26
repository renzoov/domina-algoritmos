package main

import (
	"fmt"
	"slices"
)

// @mostrar
func trios(xs []int) [][3]int {
	slices.Sort(xs)
	var sale [][3]int
	for f := range xs { // el primero, fijo
		if f > 0 && xs[f] == xs[f-1] {
			continue // ya se probó con este valor
		}
		i, j := f+1, len(xs)-1
		for i < j {
			suma := xs[f] + xs[i] + xs[j]
			switch {
			case suma < 0:
				i++
			case suma > 0:
				j--
			default:
				sale = append(sale, [3]int{xs[f], xs[i], xs[j]})
				i++
				for i < j && xs[i] == xs[i-1] {
					i++ // salta los iguales
				}
				j--
			}
		}
	}
	return sale
}
// @fin

func main() {
	for _, t := range trios([]int{2, -1, 0, 1, -1, 2, -3}) {
		fmt.Println(t[0], t[1], t[2])
	}
}
