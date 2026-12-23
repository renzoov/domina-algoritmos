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

func borrar(n *Nodo, x int) *Nodo {
	switch {
	case n == nil:
		return nil // no estaba
	case x < n.valor:
		n.izq = borrar(n.izq, x)
	case x > n.valor:
		n.der = borrar(n.der, x)
	case n.izq == nil:
		return n.der // cero hijos, o solo el derecho
	case n.der == nil:
		return n.izq // solo el izquierdo
	default: // dos: sube el menor de la derecha
		menor := n.der
		for menor.izq != nil {
			menor = menor.izq
		}
		n.valor = menor.valor
		n.der = borrar(n.der, menor.valor)
	}
	return n
}

func enOrden(n *Nodo) []int {
	if n == nil {
		return nil
	}
	return append(append(enOrden(n.izq), n.valor), enOrden(n.der)...)
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 8, izq: &Nodo{valor: 3, izq: &Nodo{valor: 1}, der: &Nodo{valor: 6, izq: &Nodo{valor: 4}, der: &Nodo{valor: 7}}}, der: &Nodo{valor: 10, der: &Nodo{valor: 14, izq: &Nodo{valor: 13}}}}
	raiz = borrar(raiz, 4)
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
	raiz = borrar(raiz, 10)
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
	raiz = borrar(raiz, 3)
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
}
