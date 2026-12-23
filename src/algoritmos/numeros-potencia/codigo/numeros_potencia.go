package main

import "fmt"

// @mostrar
func potencia(base, n, m int) int {
	r := 1
	base %= m
	for n > 0 {
		if n&1 == 1 {
			r = r * base % m // este bit de n hace falta
		}
		base = base * base % m // la siguiente: al cuadrado
		n >>= 1
	}
	return r
}
// @fin

func main() {
	fmt.Println(potencia(7, 13, 11))
	fmt.Println(potencia(2, 1000000, 1000000007))
}
