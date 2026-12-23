package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func minimo(n *Nodo) int {
	for n.izq != nil {
		n = n.izq
	}
	return n.valor
}

func sucesor(n *Nodo, x int) int {
	mejor := -1 // -1: no hay ninguno mayor
	for n != nil {
		if n.valor > x {
			mejor = n.valor // sirve; ¿habrá uno más cercano?
			n = n.izq
		} else {
			n = n.der
		}
	}
	return mejor
}

func predecesor(n *Nodo, x int) int {
	mejor := -1
	for n != nil {
		if n.valor < x {
			mejor = n.valor
			n = n.der
		} else {
			n = n.izq
		}
	}
	return mejor
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 8, izq: &Nodo{valor: 3, izq: &Nodo{valor: 1}, der: &Nodo{valor: 6, izq: &Nodo{valor: 4}, der: &Nodo{valor: 7}}}, der: &Nodo{valor: 10, der: &Nodo{valor: 14, izq: &Nodo{valor: 13}}}}
	fmt.Println(minimo(raiz))
	fmt.Println(sucesor(raiz, 8))
	fmt.Println(predecesor(raiz, 8))
}
