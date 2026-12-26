package main

import (
	"fmt"
	"math"
)

// @mostrar
func cabe(n, limite float64) string {
	f := 1.0
	for i := 2.0; i <= n && f <= limite; i++ { // factorial, parando en cuanto se pasa
		f *= i
	}
	switch {
	case f <= limite:
		return "n!"
	case math.Pow(2, n) <= limite:
		return "2^n"
	case n*n*n <= limite:
		return "n^3"
	case n*n <= limite:
		return "n^2"
	case n*math.Log2(n) <= limite:
		return "n log n"
	case n <= limite:
		return "n"
	}
	return "log n"
}
// @fin

func main() {
	for _, n := range []int{10, 20, 300, 5000, 100000, 10000000, 1000000000} {
		fmt.Println(n, cabe(float64(n), 1e8))
	}
}
