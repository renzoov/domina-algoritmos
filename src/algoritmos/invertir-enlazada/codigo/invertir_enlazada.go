package main

import "fmt"

type Nodo struct {
	valor     int
	siguiente *Nodo
}

// @mostrar
func invertir(inicio *Nodo) *Nodo {
	var previo *Nodo
	nodo := inicio
	for nodo != nil {
		proximo := nodo.siguiente
		nodo.siguiente = previo
		previo = nodo
		nodo = proximo
	}
	return previo
}
// @fin

func main() {
	lista := &Nodo{7, &Nodo{3, &Nodo{9, &Nodo{5, nil}}}}
	for n := invertir(lista); n != nil; n = n.siguiente {
		fmt.Println(n.valor)
	}
}
