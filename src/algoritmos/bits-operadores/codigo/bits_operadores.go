package main

import (
	"fmt"
	"strings"
)

// @mostrar
func opera(a, b int) []int {
	return []int{
		a & b,  // y: 1 si los dos son 1
		a | b,  // o: 1 si alguno es 1
		a ^ b,  // o exclusivo: 1 si son distintos
		a << 1, // un puesto a la izquierda: el doble
		a >> 1, // un puesto a la derecha: la mitad
	}
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(opera(12, 10)), "[]"))
}
