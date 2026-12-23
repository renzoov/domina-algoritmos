package main

import (
	"fmt"
	"slices"
)

// @mostrar
type Nodo struct {
	claves []int
	hijos  []*Nodo // vacía si es una hoja
}

type ArbolB struct {
	maximo int
	raiz   *Nodo
}

func nuevoArbolB(maximo int) *ArbolB { return &ArbolB{maximo, &Nodo{}} }

func (a *ArbolB) insertarTodos(xs []int) {
	for _, x := range xs {
		if clave, der := a.mete(a.raiz, x); der != nil { // un nivel más
			a.raiz = &Nodo{[]int{clave}, []*Nodo{a.raiz, der}}
		}
	}
}

func (a *ArbolB) mete(n *Nodo, x int) (int, *Nodo) {
	i, esta := slices.BinarySearch(n.claves, x)
	if esta {
		return 0, nil
	}
	if len(n.hijos) == 0 {
		n.claves = slices.Insert(n.claves, i, x)
	} else if clave, der := a.mete(n.hijos[i], x); der != nil { // un hijo se ha dividido
		n.claves = slices.Insert(n.claves, i, clave)
		n.hijos = slices.Insert(n.hijos, i+1, der)
	}
	if len(n.claves) <= a.maximo {
		return 0, nil
	}
	m := len(n.claves) / 2 // dividir: sube la del medio
	clave, der := n.claves[m], &Nodo{claves: slices.Clone(n.claves[m+1:])}
	n.claves = n.claves[:m]
	if len(n.hijos) > 0 {
		der.hijos = slices.Clone(n.hijos[m+1:])
		n.hijos = n.hijos[:m+1]
	}
	return clave, der
}

func (a *ArbolB) esta(x int) bool {
	for n := a.raiz; ; {
		i, esta := slices.BinarySearch(n.claves, x)
		if esta || len(n.hijos) == 0 {
			return esta
		}
		n = n.hijos[i]
	}
}

func (a *ArbolB) niveles() int {
	c := 1
	for n := a.raiz; len(n.hijos) > 0; n = n.hijos[0] {
		c++
	}
	return c
}
// @fin

func main() {
	a := nuevoArbolB(3)
	a.insertarTodos([]int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10})
	fmt.Println(a.niveles())
	if a.esta(7) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if a.esta(11) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
