package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func cuenta(n *Nodo) int {
	if n == nil {
		return 0
	}
	return 1 + cuenta(n.izq) + cuenta(n.der)
}

func altura(n *Nodo) int {
	if n == nil {
		return -1 // para que una hoja valga 0
	}
	return 1 + max(altura(n.izq), altura(n.der))
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 8, izq: &Nodo{valor: 3, izq: &Nodo{valor: 1}, der: &Nodo{valor: 6, izq: &Nodo{valor: 4}}}, der: &Nodo{valor: 10, der: &Nodo{valor: 14}}}
	fmt.Println(cuenta(raiz))
	fmt.Println(altura(raiz))
}
