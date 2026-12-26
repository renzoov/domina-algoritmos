package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func diametro(raiz *Nodo) int {
	mejor := 0
	var hondo func(n *Nodo) int
	hondo = func(n *Nodo) int { // ramas hasta su hoja más lejana
		if n == nil {
			return -1
		}
		izq, der := hondo(n.izq)+1, hondo(n.der)+1
		mejor = max(mejor, izq+der) // el camino que gira en n
		return max(izq, der)        // arriba solo puede subir un lado
	}
	hondo(raiz)
	return mejor
}
// @fin

func main() {
	fmt.Println(diametro(&Nodo{1, &Nodo{2, &Nodo{4, &Nodo{6, nil, nil}, nil}, &Nodo{5, nil, &Nodo{7, nil, nil}}}, nil}))
}
