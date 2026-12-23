package main

import (
	"fmt"
	"strings"
)

// @mostrar
func ordenes(letras []string) []string {
	var hallados, orden []string
	usada := make([]bool, len(letras))
	var probar func()
	probar = func() {
		if len(orden) == len(letras) {
			hallados = append(hallados, strings.Join(orden, ""))
			return
		}
		for i, letra := range letras {
			if usada[i] {
				continue // ya está puesta
			}
			usada[i] = true // elegir
			orden = append(orden, letra)
			probar()                     // seguir
			orden = orden[:len(orden)-1] // deshacer las dos cosas
			usada[i] = false
		}
	}
	probar()
	return hallados
}
// @fin

func main() {
	xs := []string{"A", "B", "C"}
	fmt.Println(strings.Join(ordenes(xs), " "))
}
