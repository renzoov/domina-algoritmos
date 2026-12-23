package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func soloHijos(n *Nodo) bool { // ¡mal!: solo mira a los hijos
	if n == nil {
		return true
	}
	if n.izq != nil && n.izq.valor >= n.valor {
		return false
	}
	if n.der != nil && n.der.valor <= n.valor {
		return false
	}
	return soloHijos(n.izq) && soloHijos(n.der)
}

func valido(n *Nodo) bool {
	return entre(n, nil, nil) // nil: sin límite
}

func entre(n, menor, mayor *Nodo) bool {
	if n == nil {
		return true
	}
	if menor != nil && n.valor <= menor.valor {
		return false
	}
	if mayor != nil && n.valor >= mayor.valor {
		return false
	}
	return entre(n.izq, menor, n) && entre(n.der, n, mayor)
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 8, izq: &Nodo{valor: 3, izq: &Nodo{valor: 1}, der: &Nodo{valor: 9}}, der: &Nodo{valor: 10, der: &Nodo{valor: 14}}}
	if soloHijos(raiz) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if valido(raiz) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
