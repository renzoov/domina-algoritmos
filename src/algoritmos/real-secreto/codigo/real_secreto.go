package main

import "fmt"

// @mostrar
func potencia(base, exp, p int) int { // base^exp, y el resto entre p
	sale := 1
	for exp > 0 {
		if exp%2 == 1 {
			sale = sale * base % p
		}
		base, exp = base*base%p, exp/2
	}
	return sale
}
// @fin

func main() {
	p, g := 23, 5                                                                  // públicos: los conoce todo el mundo
	secretoAna, secretoLuis := 6, 15                                               // no salen nunca de casa
	enviaAna, enviaLuis := potencia(g, secretoAna, p), potencia(g, secretoLuis, p) // esto sí se ve pasar
	fmt.Println(enviaAna, enviaLuis)
	fmt.Println(potencia(enviaLuis, secretoAna, p), potencia(enviaAna, secretoLuis, p))
}
