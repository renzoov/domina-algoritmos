package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor, prio int
	izq, der    *Nodo
}

func rotarDerecha(n *Nodo) *Nodo {
	sube := n.izq
	n.izq, sube.der = sube.der, n
	return sube
}

func rotarIzquierda(n *Nodo) *Nodo {
	sube := n.der
	n.der, sube.izq = sube.izq, n
	return sube
}

func insertar(n *Nodo, x int) *Nodo {
	if n == nil {
		// Aquí iría rand.Int(). Con esta cuenta sale siempre lo mismo
		return &Nodo{valor: x, prio: x * 40503 % 65536}
	}
	if x < n.valor {
		n.izq = insertar(n.izq, x)
		if n.izq.prio > n.prio {
			return rotarDerecha(n) // el hijo manda más: sube
		}
	} else if x > n.valor {
		n.der = insertar(n.der, x)
		if n.der.prio > n.prio {
			return rotarIzquierda(n)
		}
	}
	return n
}

func altura(n *Nodo) int {
	if n == nil {
		return -1
	}
	return 1 + max(altura(n.izq), altura(n.der))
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
	fmt.Println(altura(raiz))
	fmt.Println(strings.Trim(fmt.Sprint(enOrden(raiz)), "[]"))
}
