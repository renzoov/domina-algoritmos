package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor, alto int // alto se guarda para no recalcularla
	izq, der    *Nodo
}

func alto(n *Nodo) int {
	if n == nil {
		return -1
	}
	return n.alto
}

func medir(n *Nodo) {
	n.alto = 1 + max(alto(n.izq), alto(n.der))
}

func rotarDerecha(n *Nodo) *Nodo {
	sube := n.izq
	n.izq, sube.der = sube.der, n
	medir(n) // primero el que baja
	medir(sube)
	return sube
}

func rotarIzquierda(n *Nodo) *Nodo {
	sube := n.der
	n.der, sube.izq = sube.izq, n
	medir(n)
	medir(sube)
	return sube
}

func equilibrar(n *Nodo) *Nodo {
	medir(n)
	resta := alto(n.izq) - alto(n.der)
	if resta > 1 { // pesa a la izquierda
		if alto(n.izq.izq) < alto(n.izq.der) {
			n.izq = rotarIzquierda(n.izq) // era un zigzag
		}
		return rotarDerecha(n)
	}
	if resta < -1 { // pesa a la derecha
		if alto(n.der.der) < alto(n.der.izq) {
			n.der = rotarDerecha(n.der)
		}
		return rotarIzquierda(n)
	}
	return n
}

func insertar(n *Nodo, x int) *Nodo {
	if n == nil {
		return &Nodo{valor: x}
	}
	if x < n.valor {
		n.izq = insertar(n.izq, x)
	} else if x > n.valor {
		n.der = insertar(n.der, x)
	}
	return equilibrar(n) // lo único nuevo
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
	fmt.Println(alto(raiz))
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
}
