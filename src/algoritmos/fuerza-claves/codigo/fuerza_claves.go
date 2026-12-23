package main

import (
	"fmt"
	"strings"
)

// @mostrar
func claves(letras []string, largo int) []string {
	total := 1
	for range largo {
		total *= len(letras)
	}
	var todas []string
	for n := range total { // una opción por número
		clave := ""
		for range largo {
			clave = letras[n%len(letras)] + clave // la última cifra
			n /= len(letras)                      // y se quita
		}
		todas = append(todas, clave)
	}
	return todas
}
// @fin

func main() {
	xs := []string{"a", "b", "c"}
	fmt.Println(strings.Join(claves(xs, 2), " "))
}
