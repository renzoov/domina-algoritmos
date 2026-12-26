package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func comun(n *Nodo, a, b int) *Nodo {
	if n == nil || n.valor == a || n.valor == b {
		return n // nada, o uno de los dos
	}
	izq, der := comun(n.izq, a, b), comun(n.der, a, b)
	if izq != nil && der != nil {
		return n // uno por cada lado: es este
	}
	if izq != nil { // lo que haya encontrado un lado
		return izq
	}
	return der
}
// @fin

func main() {
	raiz := &Nodo{3, &Nodo{5, &Nodo{6, nil, nil}, &Nodo{2, &Nodo{7, nil, nil}, &Nodo{4, nil, nil}}}, &Nodo{1, &Nodo{0, nil, nil}, &Nodo{8, nil, nil}}}
	fmt.Println(comun(raiz, 7, 6).valor, comun(raiz, 5, 4).valor, comun(raiz, 7, 8).valor)
}
