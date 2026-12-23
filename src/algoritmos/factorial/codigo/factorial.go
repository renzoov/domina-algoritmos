package main

import "fmt"

// @mostrar
func factorial(n int) int {
	if n == 0 {
		return 1
	}
	return n * factorial(n-1)
}
// @fin

// Cada línea de la entrada trae un número
func main() {
	var n int
	for {
		if _, err := fmt.Scan(&n); err != nil {
			return
		}
		fmt.Println(factorial(n))
	}
}
