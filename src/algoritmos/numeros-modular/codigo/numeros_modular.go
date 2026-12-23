package main

import "fmt"

// @mostrar
func resta(a, b, m int) int {
	return ((a-b)%m + m) % m // el resto puede salir negativo: se suma una vuelta
}

func inverso(a, m int) int {
	r, r2 := m, a%m // los restos de Euclides
	t, t2 := 0, 1   // cuántas veces a hay en cada resto
	for r2 != 0 {
		q := r / r2
		r, r2 = r2, r-q*r2
		t, t2 = t2, t-q*t2
	}
	return (t + m) % m // solo si el último resto, r, es 1
}
// @fin

func main() {
	fmt.Println(resta(3, 8, 12))
	fmt.Println(inverso(3, 11))
}
