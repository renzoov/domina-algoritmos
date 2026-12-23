package main

import "fmt"

type Nodo struct {
	valor     int
	siguiente *Nodo
}

// @mostrar
func mitad(inicio *Nodo) *Nodo {
	lento, rapido := inicio, inicio
	for rapido != nil && rapido.siguiente != nil {
		lento = lento.siguiente
		rapido = rapido.siguiente.siguiente
	}
	return lento
}

func hayCiclo(inicio *Nodo) bool {
	lento, rapido := inicio, inicio
	for rapido != nil && rapido.siguiente != nil {
		lento = lento.siguiente
		rapido = rapido.siguiente.siguiente
		if lento == rapido {
			return true
		}
	}
	return false
}
// @fin

func main() {
	cinco := &Nodo{5, nil}
	tres := &Nodo{3, &Nodo{4, cinco}}
	lista := &Nodo{1, &Nodo{2, tres}}
	fmt.Println(mitad(lista).valor)
	for range 2 {
		if hayCiclo(lista) {
			fmt.Println(1)
		} else {
			fmt.Println(0)
		}
		cinco.siguiente = tres
	}
}
