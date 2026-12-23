package main

import "fmt"

// @mostrar
func conTabla(n int) int { // para n de 1 en adelante
	tabla := make([]int, n+1)
	tabla[1] = 1
	for i := 2; i <= n; i++ {
		tabla[i] = tabla[i-1] + tabla[i-2]
	}
	return tabla[n]
}

func conDos(n int) int {
	a, b := 0, 1 // fib(0) y fib(1)
	for range n {
		a, b = b, a+b // avanzan una casilla
	}
	return a
}
// @fin

func main() {
	fmt.Println(conTabla(50))
	fmt.Println(conDos(50))
}
