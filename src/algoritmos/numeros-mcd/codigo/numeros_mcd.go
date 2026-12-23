package main

import "fmt"

// @mostrar
func mcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b // el divisor y el resto
	}
	return a
}

func mcm(a, b int) int {
	return a / mcd(a, b) * b // dividir antes, para que no crezca
}
// @fin

func main() {
	fmt.Println(mcd(48, 18))
	fmt.Println(mcm(48, 18))
}
