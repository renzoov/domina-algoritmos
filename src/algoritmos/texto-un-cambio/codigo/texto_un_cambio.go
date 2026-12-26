package main

import "fmt"

// @mostrar
func unCambio(a, b string) bool {
	if len(a) > len(b) {
		a, b = b, a // a es la corta, o miden igual
	}
	if len(b)-len(a) > 1 {
		return false
	}
	for i := range len(a) {
		if a[i] == b[i] {
			continue
		}
		if len(a) == len(b) {
			return a[i+1:] == b[i+1:] // se cambia la letra
		}
		return a[i:] == b[i+1:] // sobra una en la larga
	}
	return true // iguales, o sobra la última
}
// @fin

func main() {
	for _, p := range [][2]string{{"casa", "caza"}, {"sol", "sola"}, {"gato", "pata"}, {"luz", "luz"}} {
		if unCambio(p[0], p[1]) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
