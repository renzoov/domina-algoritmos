package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func insertar(n *Nodo, x int) *Nodo {
	if n == nil {
		return &Nodo{valor: x} // aquí hay un hueco: es su sitio
	}
	if x < n.valor {
		n.izq = insertar(n.izq, x)
	} else if x > n.valor {
		n.der = insertar(n.der, x)
	}
	return n // si ya estaba, no cambia nada
}

func enOrden(n *Nodo) []int {
	if n == nil {
		return nil
	}
	return append(append(enOrden(n.izq), n.valor), enOrden(n.der)...)
}
// @fin

func main() {
	var raiz *Nodo = nil
	raiz = insertar(raiz, 8)
	raiz = insertar(raiz, 3)
	raiz = insertar(raiz, 10)
	raiz = insertar(raiz, 1)
	raiz = insertar(raiz, 6)
	raiz = insertar(raiz, 3)
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
}
