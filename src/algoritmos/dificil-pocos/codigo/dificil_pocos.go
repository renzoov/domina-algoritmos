package main

import "fmt"

// @mostrar
func bastan(calles [][2]int, k int) bool {
	if len(calles) == 0 {
		return true // todas vigiladas
	}
	if k == 0 {
		return false
	}
	for _, x := range calles[0] { // una punta u otra
		quedan := [][2]int{}
		for _, c := range calles {
			if c[0] != x && c[1] != x {
				quedan = append(quedan, c)
			}
		}
		if bastan(quedan, k-1) {
			return true
		}
	}
	return false
}
// @fin

func main() {
	calles := [][2]int{{0, 1}, {0, 2}, {0, 3}, {3, 4}, {3, 5}, {5, 6}}
	di := map[bool]string{true: "si", false: "no"}
	fmt.Println(di[bastan(calles, 2)], di[bastan(calles, 3)])
}
