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

func postorden(raiz *Nodo) []int {
	var sale []int
	var visita func(n *Nodo)
	visita = func(n *Nodo) {
		if n == nil {
			return
		}
		visita(n.izq)
		visita(n.der)
		sale = append(sale, n.valor) // el nodo, al final
	}
	visita(raiz)
	return sale
}

func suma(n *Nodo) int {
	if n == nil {
		return 0
	}
	return suma(n.izq) + suma(n.der) + n.valor
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 4, izq: &Nodo{valor: 2, izq: &Nodo{valor: 1}, der: &Nodo{valor: 3}}, der: &Nodo{valor: 6, izq: &Nodo{valor: 5}, der: &Nodo{valor: 7}}}
	fmt.Println(strings.Trim(fmt.Sprint(postorden(raiz)), "[]"))
	fmt.Println(suma(raiz))
}
