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

func porNiveles(raiz *Nodo) []int {
	var sale []int
	cola := []*Nodo{raiz}
	for len(cola) > 0 {
		n := cola[0] // el que lleva más tiempo
		cola = cola[1:]
		if n == nil {
			continue
		}
		sale = append(sale, n.valor)
		cola = append(cola, n.izq, n.der)
	}
	return sale
}
// @fin

func main() {
	var raiz *Nodo = &Nodo{valor: 4, izq: &Nodo{valor: 2, izq: &Nodo{valor: 1}, der: &Nodo{valor: 3}}, der: &Nodo{valor: 6, izq: &Nodo{valor: 5}, der: &Nodo{valor: 7}}}
	fmt.Println(strings.Trim(fmt.Sprint(porNiveles(raiz)), "[]"))
}
