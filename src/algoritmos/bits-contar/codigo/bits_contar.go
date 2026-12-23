package main

import "fmt"

// @mostrar
func cuentaUnos(x int) int { // ya hecho: bits.OnesCount, del paquete math/bits
	unos := 0
	for x != 0 {
		x &= x - 1 // apaga el último 1
		unos++
	}
	return unos
}
// @fin

func main() {
	fmt.Println(cuentaUnos(44))
	fmt.Println(cuentaUnos(255))
}
