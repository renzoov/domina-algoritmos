package main

import "fmt"

// @mostrar
func mayor(coste func(int) int, limite int) int { // el n más grande que aún cabe
	n := 0
	for coste(n+1) <= limite {
		n++
	}
	return n
}

func factorial(n int) int {
	if n < 2 {
		return 1
	}
	return n * factorial(n-1)
}

func cuadrado(n int) int { return n * n }
func cubo(n int) int     { return n * n * n }
func dosALa(n int) int   { return 1 << n }
// @fin

func main() {
	for _, limite := range []int{1e9, 1e12} {
		fmt.Println(mayor(cuadrado, limite), mayor(cubo, limite), mayor(dosALa, limite), mayor(factorial, limite))
	}
}
