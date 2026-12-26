package main

import "fmt"

// @mostrar
type Nodo struct {
	valor int
	sig   *Nodo
}

func mezclar(a, b *Nodo) *Nodo {
	centinela := &Nodo{}
	ultimo := centinela
	for a != nil && b != nil {
		if b.valor < a.valor {
			a, b = b, a // el menor de los dos, siempre en a
		}
		ultimo.sig = a // se engancha
		ultimo, a = a, a.sig
	}
	if a == nil {
		a = b
	}
	ultimo.sig = a // lo que quede, entero
	return centinela.sig
}
// @fin

func main() {
	a, b := &Nodo{1, &Nodo{4, &Nodo{6, nil}}}, &Nodo{2, &Nodo{3, &Nodo{7, nil}}}
	for n := mezclar(a, b); n != nil; n = n.sig {
		if n.sig == nil {
			fmt.Println(n.valor)
		} else {
			fmt.Print(n.valor, " ")
		}
	}
}
