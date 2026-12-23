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

func rotarDerecha(n *Nodo) *Nodo {
	sube := n.izq
	if sube == nil {
		return n
	}
	n.izq = sube.der // el del medio cambia de padre
	sube.der = n
	return sube // la nueva raíz
}

func rotarIzquierda(n *Nodo) *Nodo {
	sube := n.der
	if sube == nil {
		return n
	}
	n.der = sube.izq
	sube.izq = n
	return sube
}

func preorden(n *Nodo) []int {
	if n == nil {
		return nil
	}
	return append(append([]int{n.valor}, preorden(n.izq)...), preorden(n.der)...)
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 6, izq: &Nodo{valor: 4, izq: &Nodo{valor: 2}, der: &Nodo{valor: 5}}, der: &Nodo{valor: 7}}
	fmt.Println(strings.Trim(fmt.Sprint(preorden(raiz)), "[]"))
	raiz = rotarDerecha(raiz)
	fmt.Println(strings.Trim(fmt.Sprint(preorden(raiz)), "[]"))
	raiz = rotarIzquierda(raiz)
	fmt.Println(strings.Trim(fmt.Sprint(preorden(raiz)), "[]"))
}
