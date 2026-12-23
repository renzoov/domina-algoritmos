package main

import "fmt"

// @mostrar
func esPotencia(x int) bool {
	return x > 0 && x&(x-1) == 0 // un solo 1
}

func siguiente(x int) int { // la menor potencia de dos que llega a x
	p := 1
	for p < x {
		p <<= 1 // el doble
	}
	return p
}
// @fin

func main() {
	if esPotencia(64) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if esPotencia(40) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(siguiente(40))
}
