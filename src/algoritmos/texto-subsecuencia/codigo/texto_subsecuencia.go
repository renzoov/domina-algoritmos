package main

import "fmt"

// @mostrar
func esSubsecuencia(corta, larga string) bool {
	i := 0 // cuántas letras de la corta ya están
	for j := range len(larga) {
		if i < len(corta) && corta[i] == larga[j] {
			i++ // encontrada: a por la siguiente
		}
	}
	return i == len(corta)
}
// @fin

func main() {
	for _, p := range []string{"mulo", "lomo"} {
		if esSubsecuencia(p, "murcielago") {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
