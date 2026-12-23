package main

import (
	"fmt"
	"strings"
)

// @mostrar
func mezclar(a, b []int) []int {
	sale := make([]int, 0, len(a)+len(b))
	i, j := 0, 0
	for i < len(a) && j < len(b) {
		if a[i] <= b[j] { // en un empate, primero el de a
			sale = append(sale, a[i])
			i++
		} else {
			sale = append(sale, b[j])
			j++
		}
	}
	sale = append(sale, a[i:]...) // solo una de las dos tiene algo
	return append(sale, b[j:]...)
}
// @fin

func main() {
	r := mezclar([]int{2, 5, 8}, []int{1, 4, 6, 9})
	fmt.Println(strings.Trim(fmt.Sprint(r), "[]"))
}
