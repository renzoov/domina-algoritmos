package main

import "fmt"

// @mostrar
func pareja(xs []int, meta int) (int, int, bool) {
	i, j := 0, len(xs)-1
	for i < j { // dos elementos distintos
		suma := xs[i] + xs[j]
		switch {
		case suma == meta:
			return i, j, true
		case suma < meta:
			i++ // falta: el pequeño no sirve con nadie
		default:
			j-- // sobra: el grande no sirve con nadie
		}
	}
	return 0, 0, false
}
// @fin

func main() {
	for _, meta := range []int{10, 20} {
		if i, j, hay := pareja([]int{1, 3, 4, 6, 8, 11}, meta); hay {
			fmt.Println(i, j)
		} else {
			fmt.Println("no")
		}
	}
}
