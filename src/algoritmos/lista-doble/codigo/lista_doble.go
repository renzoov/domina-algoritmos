package main

import "fmt"

// @mostrar
type Nodo struct {
	valor               int
	anterior, siguiente *Nodo
}

type ListaDoble struct {
	inicio, fin *Nodo
}

func (l *ListaDoble) Agregar(valor int) *Nodo {
	nodo := &Nodo{valor: valor, anterior: l.fin}
	if l.fin == nil {
		l.inicio = nodo
	} else {
		l.fin.siguiente = nodo
	}
	l.fin = nodo
	return nodo
}

func (l *ListaDoble) Quitar(nodo *Nodo) {
	if nodo.anterior == nil {
		l.inicio = nodo.siguiente
	} else {
		nodo.anterior.siguiente = nodo.siguiente
	}
	if nodo.siguiente == nil {
		l.fin = nodo.anterior
	} else {
		nodo.siguiente.anterior = nodo.anterior
	}
}
// @fin

func main() {
	var lista ListaDoble
	lista.Agregar(7)
	medio := lista.Agregar(3)
	lista.Agregar(9)
	lista.Quitar(medio)
	for nodo := lista.fin; nodo != nil; nodo = nodo.anterior {
		fmt.Println(nodo.valor)
	}
}
