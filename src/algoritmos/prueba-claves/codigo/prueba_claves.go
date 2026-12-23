package main

import (
	"fmt"
	"strings"
)

// @mostrar
func claves(n int) []string {
	var halladas []string
	var clave []byte
	var probar func()
	probar = func() {
		k := len(clave)
		if k == n { // completa: se apunta
			halladas = append(halladas, string(clave))
			return
		}
		for _, cifra := range []byte("01") {
			if cifra == '1' && k > 0 && clave[k-1] == '1' {
				continue // no se permite
			}
			clave = append(clave, cifra) // elegir
			probar()                     // seguir
			clave = clave[:k]            // deshacer
		}
	}
	probar()
	return halladas
}
// @fin

func main() {
	fmt.Println(strings.Join(claves(3), " "))
}
