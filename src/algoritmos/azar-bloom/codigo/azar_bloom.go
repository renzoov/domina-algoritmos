package main

import (
	"fmt"
	"math"
	"strings"
)

// @mostrar
func medidas(elementos, error float64) (bits, funciones int) {
	b := math.Ceil(elementos * math.Log(1/error) / (math.Ln2 * math.Ln2))
	return int(b), int(math.Round(b / elementos * math.Ln2))
}

func casillas(h1, h2, bits, funciones int) []int { // dos hashes bastan: los demás salen de ellos
	sale := make([]int, funciones)
	for i := range sale {
		sale[i] = (h1 + i*h2) % bits
	}
	return sale
}
// @fin

func main() {
	fmt.Println(medidas(1000, 0.01))
	fmt.Println(medidas(1000, 0.001))
	fmt.Println(strings.Trim(fmt.Sprint(casillas(5, 7, 20, 4)), "[]"))
}
