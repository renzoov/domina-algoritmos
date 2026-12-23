package main

import "fmt"

// @mostrar
func cima(lista []int) int {
	izq, der := 0, len(lista)-1
	for izq < der {
		tercio := (der - izq) / 3
		a, b := izq+tercio, der-tercio
		if lista[a] < lista[b] {
			izq = a + 1 // en a todavía se sube
		} else {
			der = b - 1 // en b ya se baja
		}
	}
	return izq
}
// @fin

func main() {
	fmt.Println(cima([]int{2, 5, 9, 14, 17, 11, 6, 3}))
}
