package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor     int
	siguiente *Nodo
}

type Lista struct {
	inicio *Nodo
}

func (l *Lista) AgregarAlPrincipio(valor int) {
	l.inicio = &Nodo{valor, l.inicio}
}

func (l *Lista) Posicion(valor int) int {
	i := 0
	for nodo := l.inicio; nodo != nil; nodo = nodo.siguiente {
		if nodo.valor == valor {
			return i
		}
		i++
	}
	return -1
}

func (l *Lista) Valores() []int {
	var vistos []int
	for nodo := l.inicio; nodo != nil; nodo = nodo.siguiente {
		vistos = append(vistos, nodo.valor)
	}
	return vistos
}
// @fin

func main() {
	var lista Lista
	for _, n := range []int{9, 3, 7} {
		lista.AgregarAlPrincipio(n)
	}
	fmt.Println(strings.Trim(fmt.Sprint(lista.Valores()), "[]"))
	fmt.Println(lista.Posicion(9), lista.Posicion(4))
}
