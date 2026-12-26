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

func desdeLaDerecha(raiz *Nodo) (sale []int) {
	nivel := []*Nodo{raiz}
	for len(nivel) > 0 && nivel[0] != nil {
		sale = append(sale, nivel[len(nivel)-1].valor) // el último del nivel tapa a los demás
		var otro []*Nodo
		for _, n := range nivel {
			for _, h := range []*Nodo{n.izq, n.der} {
				if h != nil {
					otro = append(otro, h)
				}
			}
		}
		nivel = otro
	}
	return
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(desdeLaDerecha(&Nodo{1, &Nodo{2, nil, &Nodo{5, &Nodo{6, nil, nil}, nil}}, &Nodo{3, nil, nil}})), "[]"))
}
