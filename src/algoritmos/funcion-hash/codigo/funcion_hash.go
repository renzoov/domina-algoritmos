package main

import "fmt"

// @mostrar
func casilla(texto string, casillas int) int {
	h := 0
	for _, c := range texto {
		h = (h*31 + int(c)) % casillas
	}
	return h
}
// @fin

func main() {
	fmt.Println(casilla("amor", 101))
	fmt.Println(casilla("roma", 101))
}
