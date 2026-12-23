package main

import "fmt"

// @mostrar
type Nodo struct {
	valor     int
	siguiente *Nodo
}

func insertarDespues(nodo *Nodo, valor int) {
	nodo.siguiente = &Nodo{valor, nodo.siguiente}
}

func borrar(inicio *Nodo, valor int) *Nodo {
	if inicio == nil {
		return nil
	}
	if inicio.valor == valor {
		return inicio.siguiente
	}
	anterior := inicio
	for anterior.siguiente != nil {
		if anterior.siguiente.valor == valor {
			anterior.siguiente = anterior.siguiente.siguiente
			break
		}
		anterior = anterior.siguiente
	}
	return inicio
}
// @fin

func main() {
	inicio := &Nodo{7, &Nodo{3, &Nodo{9, nil}}}
	insertarDespues(inicio.siguiente, 5)
	inicio = borrar(inicio, 7)
	for nodo := inicio; nodo != nil; nodo = nodo.siguiente {
		fmt.Println(nodo.valor)
	}
}
