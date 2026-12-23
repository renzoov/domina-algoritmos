package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor    int
	roja     bool
	izq, der *Nodo
}

func esRoja(n *Nodo) bool {
	return n != nil && n.roja // el vacío cuenta como negro
}

func rotarIzquierda(n *Nodo) *Nodo {
	sube := n.der
	n.der, sube.izq = sube.izq, n
	sube.roja, n.roja = n.roja, true // hereda el color
	return sube
}

func rotarDerecha(n *Nodo) *Nodo {
	sube := n.izq
	n.izq, sube.der = sube.der, n
	sube.roja, n.roja = n.roja, true
	return sube
}

func mete(n *Nodo, x int) *Nodo {
	if n == nil {
		return &Nodo{valor: x, roja: true} // los nuevos entran en rojo
	}
	if x < n.valor {
		n.izq = mete(n.izq, x)
	} else if x > n.valor {
		n.der = mete(n.der, x)
	}
	if esRoja(n.der) && !esRoja(n.izq) {
		n = rotarIzquierda(n) // rojo a la derecha
	}
	if esRoja(n.izq) && esRoja(n.izq.izq) {
		n = rotarDerecha(n) // dos rojos seguidos
	}
	if esRoja(n.izq) && esRoja(n.der) {
		n.roja, n.izq.roja, n.der.roja = true, false, false // el rojo sube
	}
	return n
}

func insertar(raiz *Nodo, x int) *Nodo {
	raiz = mete(raiz, x)
	raiz.roja = false // la raíz, siempre negra
	return raiz
}

func negros(n *Nodo) int { // por cualquier camino da lo mismo
	if n == nil {
		return 0
	}
	if n.roja {
		return negros(n.izq)
	}
	return negros(n.izq) + 1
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
	raiz = insertar(raiz, 1)
	raiz = insertar(raiz, 2)
	raiz = insertar(raiz, 3)
	raiz = insertar(raiz, 4)
	raiz = insertar(raiz, 5)
	raiz = insertar(raiz, 6)
	raiz = insertar(raiz, 7)
	fmt.Println(negros(raiz))
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
}
