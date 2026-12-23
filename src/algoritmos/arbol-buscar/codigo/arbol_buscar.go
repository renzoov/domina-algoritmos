package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func esta(n *Nodo, x int) bool {
	for n != nil {
		if x == n.valor {
			return true
		}
		if x < n.valor {
			n = n.izq
		} else {
			n = n.der
		}
	}
	return false // se acabó el camino
}

func estaRecursivo(n *Nodo, x int) bool {
	if n == nil {
		return false
	}
	if x < n.valor {
		return estaRecursivo(n.izq, x)
	}
	return x == n.valor || estaRecursivo(n.der, x)
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 8, izq: &Nodo{valor: 3, izq: &Nodo{valor: 1}, der: &Nodo{valor: 6, izq: &Nodo{valor: 4}, der: &Nodo{valor: 7}}}, der: &Nodo{valor: 10, der: &Nodo{valor: 14, izq: &Nodo{valor: 13}}}}
	if esta(raiz, 7) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if esta(raiz, 5) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if estaRecursivo(raiz, 7) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if estaRecursivo(raiz, 5) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
