package main

import "fmt"

// @mostrar
func extremo(lista []int, x int, haciaIzquierda bool) int {
	izq, der, respuesta := 0, len(lista)-1, -1
	for izq <= der {
		medio := izq + (der-izq)/2
		switch {
		case lista[medio] == x:
			respuesta = medio // se anota y se sigue
			if haciaIzquierda {
				der = medio - 1
			} else {
				izq = medio + 1
			}
		case lista[medio] < x:
			izq = medio + 1
		default:
			der = medio - 1
		}
	}
	return respuesta
}
// @fin

func main() {
	lista := []int{1, 3, 3, 3, 3, 5, 8, 9}
	fmt.Println(extremo(lista, 3, true))
	fmt.Println(extremo(lista, 3, false))
}
