package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func guardar(orden []int, x int) []int {
	i, esta := slices.BinarySearch(orden, x)
	if esta {
		return orden
	}
	return slices.Insert(orden, i, x) // mueve los demás: O(n)
}

func siguiente(orden []int, x int) int {
	i, _ := slices.BinarySearch(orden, x+1)
	return orden[i]
}
// @fin

func main() {
	var orden []int
	for _, x := range []int{8, 3, 10, 1, 6} {
		orden = guardar(orden, x)
	}
	fmt.Println(strings.Trim(fmt.Sprint(orden), "[]"))
	fmt.Println(orden[0])
	fmt.Println(siguiente(orden, 6))
}
