package main

import "fmt"

// @mostrar
func mcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}
// @fin

// Cada línea de la entrada trae dos números
func main() {
	var a, b int
	for {
		if n, _ := fmt.Scan(&a, &b); n < 2 {
			return
		}
		fmt.Println(mcd(a, b))
	}
}
