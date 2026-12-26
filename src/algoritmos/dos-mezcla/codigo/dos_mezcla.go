package main

import (
	"fmt"
	"strings"
)

// @mostrar
func mezcla(a []int, n int, b []int) { // a tiene n datos, y detrás hueco para b
	i, j := n-1, len(b)-1
	for k := len(a) - 1; j >= 0; k-- { // desde el final, mientras quede algo en b
		if i >= 0 && a[i] > b[j] {
			a[k] = a[i]
			i--
		} else {
			a[k] = b[j]
			j--
		}
	}
}
// @fin

func main() {
	a := []int{1, 4, 7, 0, 0, 0}
	mezcla(a, 3, []int{2, 5, 6})
	fmt.Println(strings.Trim(fmt.Sprint(a), "[]"))
}
