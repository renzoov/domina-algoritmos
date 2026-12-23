package main

import (
	"fmt"
	"strings"
)

// @mostrar
func colorea(red [][]int, orden []int) []int {
	color := make([]int, len(red)) // 0: todavía sin color
	for _, x := range orden {
		usados := map[int]bool{} // los de sus vecinos
		for _, v := range red[x] {
			usados[color[v]] = true
		}
		k := 1
		for usados[k] {
			k++
		}
		color[x] = k // el primero que esté libre
	}
	return color
}
// @fin

func main() {
	g := [][]int{{1, 3}, {0, 2, 3, 4}, {1, 4}, {0, 1, 4}, {1, 2, 3}}
	p := []int{0, 2, 3, 1, 4}
	q := []int{1, 3, 4, 0, 2}
	fmt.Println(strings.Trim(fmt.Sprint(colorea(g, p)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(colorea(g, q)), "[]"))
}
