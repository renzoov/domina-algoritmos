package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor int
	sig   *Nodo
}

func ordenar(cabeza *Nodo) *Nodo {
	if cabeza == nil || cabeza.sig == nil {
		return cabeza
	}
	lento, rapido := cabeza, cabeza.sig
	for rapido != nil && rapido.sig != nil {
		lento, rapido = lento.sig, rapido.sig.sig
	}
	b := lento.sig
	lento.sig = nil // se corta en dos
	return mezclar(ordenar(cabeza), ordenar(b))
}

func mezclar(a, b *Nodo) *Nodo {
	centinela := &Nodo{}
	fin := centinela
	for a != nil && b != nil {
		if a.valor <= b.valor {
			fin.sig, a = a, a.sig
		} else {
			fin.sig, b = b, b.sig
		}
		fin = fin.sig
	}
	if a != nil { // el resto se engancha entero
		fin.sig = a
	} else {
		fin.sig = b
	}
	return centinela.sig
}
// @fin

func main() {
	var lista *Nodo
	for _, x := range []int{2, 3, 1, 4} {
		lista = &Nodo{x, lista}
	}
	var sale []int
	for n := ordenar(lista); n != nil; n = n.sig {
		sale = append(sale, n.valor)
	}
	fmt.Println(strings.Trim(fmt.Sprint(sale), "[]"))
}
