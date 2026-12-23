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

func inorden(raiz *Nodo) []int {
	var sale []int
	var visita func(n *Nodo)
	visita = func(n *Nodo) {
		if n == nil {
			return
		}
		visita(n.izq)
		sale = append(sale, n.valor) // el nodo, en medio
		visita(n.der)
	}
	visita(raiz)
	return sale
}

func conPila(raiz *Nodo) []int {
	var sale []int
	var pila []*Nodo
	n := raiz
	for n != nil || len(pila) > 0 {
		for n != nil { // baja por la izquierda
			pila = append(pila, n)
			n = n.izq
		}
		n = pila[len(pila)-1]
		pila = pila[:len(pila)-1]
		sale = append(sale, n.valor)
		n = n.der // y ahora, su derecha
	}
	return sale
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 4, izq: &Nodo{valor: 2, izq: &Nodo{valor: 1}, der: &Nodo{valor: 3}}, der: &Nodo{valor: 6, izq: &Nodo{valor: 5}, der: &Nodo{valor: 7}}}
	fmt.Println(strings.Trim(fmt.Sprint(inorden(raiz)), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(conPila(raiz)), "[]"))
}
