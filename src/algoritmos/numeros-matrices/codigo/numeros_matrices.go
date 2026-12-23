package main

import "fmt"

// @mostrar
const M = 1_000_000_007

func por(a, b [2][2]int) (r [2][2]int) { // dos matrices de 2 × 2
	for f := range 2 {
		for c := range 2 {
			r[f][c] = (a[f][0]*b[0][c] + a[f][1]*b[1][c]) % M
		}
	}
	return r
}

func fibonacci(n int) int {
	r := [2][2]int{{1, 0}, {0, 1}} // la que no cambia nada, como el 1
	b := [2][2]int{{1, 1}, {1, 0}} // un paso de Fibonacci
	for n > 0 {
		if n&1 == 1 {
			r = por(r, b)
		}
		b = por(b, b)
		n >>= 1
	}
	return r[0][1]
}
// @fin

func main() {
	fmt.Println(fibonacci(10))
	fmt.Println(fibonacci(1000000000))
}
