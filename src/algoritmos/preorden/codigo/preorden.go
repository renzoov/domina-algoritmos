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

func preorden(raiz *Nodo) []int {
	var sale []int
	var visita func(n *Nodo)
	visita = func(n *Nodo) {
		if n == nil {
			return
		}
		sale = append(sale, n.valor) // primero el nodo
		visita(n.izq)
		visita(n.der)
	}
	visita(raiz)
	return sale
}

func conPila(raiz *Nodo) []int {
	var sale []int
	pila := []*Nodo{raiz}
	for len(pila) > 0 {
		n := pila[len(pila)-1]
		pila = pila[:len(pila)-1]
		if n == nil {
			continue
		}
		sale = append(sale, n.valor)
		pila = append(pila, n.der, n.izq) // la izquierda queda arriba
	}
	return sale
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 4, izq: &Nodo{valor: 2, izq: &Nodo{valor: 1}, der: &Nodo{valor: 3}}, der: &Nodo{valor: 6, izq: &Nodo{valor: 5}, der: &Nodo{valor: 7}}}
	fmt.Println(strings.Trim(fmt.Sprint(preorden(raiz)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(conPila(raiz)), "[]"))
}
