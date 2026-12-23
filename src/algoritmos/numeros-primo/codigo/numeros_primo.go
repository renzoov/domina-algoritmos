package main

import "fmt"

// @mostrar
func esPrimo(n int) bool {
	if n < 4 {
		return n > 1 // 2 y 3 sí; 0 y 1 no
	}
	if n%2 == 0 {
		return false // el único par primo es el 2
	}
	for d := 3; d*d <= n; d += 2 { // hasta la raíz, solo impares
		if n%d == 0 {
			return false
		}
	}
	return true
}
// @fin

func main() {
	if esPrimo(97) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if esPrimo(91) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if esPrimo(1) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
