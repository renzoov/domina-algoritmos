package main

import "fmt"

// @mostrar
func buscar(texto, patron string) int {
	n, m := len(texto), len(patron)
	salto := map[byte]int{} // cuánto avanzar según la última letra de la ventana
	for i := range m - 1 {
		salto[patron[i]] = m - 1 - i // si se repite, vale la de más a la derecha
	}
	for i := 0; i+m <= n; {
		j := m - 1
		for j >= 0 && texto[i+j] == patron[j] {
			j-- // de derecha a izquierda
		}
		if j < 0 {
			return i
		}
		if s, esta := salto[texto[i+m-1]]; esta {
			i += s
		} else {
			i += m // no está en el patrón: se salta entero
		}
	}
	return -1
}
// @fin

func main() {
	fmt.Println(buscar("UN GATO Y UN PERRO", "PERRO"))
}
