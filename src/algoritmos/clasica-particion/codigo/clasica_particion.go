package main

import "fmt"

// @mostrar
func mitades(xs []int) bool {
	total := 0
	for _, x := range xs {
		total += x
	}
	if total%2 == 1 {
		return false // impar: imposible
	}
	meta := total / 2
	sePuede := make([]bool, meta+1)
	sePuede[0] = true // al principio, solo la suma 0
	for _, x := range xs {
		for s := meta; s >= x; s-- { // de derecha a izquierda
			if sePuede[s-x] {
				sePuede[s] = true
			}
		}
	}
	return sePuede[meta]
}
// @fin

func main() {
	xs := []int{7, 5, 4, 2}
	ys := []int{7, 5, 4}
	if mitades(xs) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if mitades(ys) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
