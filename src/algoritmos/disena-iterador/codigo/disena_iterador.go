package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Aplanador struct {
	pila [][]any // lo que falta de cada nivel
}

func (a *Aplanador) HayMas() bool { // deja arriba un número, si queda alguno
	for len(a.pila) > 0 {
		fin := len(a.pila) - 1
		nivel := a.pila[fin]
		if len(nivel) == 0 {
			a.pila = a.pila[:fin] // este nivel se ha acabado
			continue
		}
		xs, esLista := nivel[0].([]any)
		if !esLista {
			return true
		}
		a.pila[fin] = nivel[1:]
		a.pila = append(a.pila, xs) // un nivel más adentro
	}
	return false
}

func (a *Aplanador) Siguiente() int {
	if !a.HayMas() {
		panic("no quedan")
	}
	fin := len(a.pila) - 1
	x := a.pila[fin][0].(int)
	a.pila[fin] = a.pila[fin][1:]
	return x
}
// @fin

func main() {
	it := &Aplanador{[][]any{{1, []any{2, []any{3}}, []any{}, 4}}}
	sale := []string{}
	for it.HayMas() {
		sale = append(sale, fmt.Sprint(it.Siguiente()))
	}
	fmt.Println(strings.Join(sale, " "))
}
