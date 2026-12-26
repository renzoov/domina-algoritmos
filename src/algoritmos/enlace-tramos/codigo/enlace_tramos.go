package main

import "fmt"

// @mostrar
type Nodo struct {
	valor int
	sig   *Nodo
}

func porTramos(inicio *Nodo, k int) *Nodo {
	centinela := &Nodo{0, inicio}
	antes := centinela
	for {
		fin := antes
		for range k { // ¿quedan k nodos?
			fin = fin.sig
			if fin == nil {
				return centinela.sig // no: el resto se queda igual
			}
		}
		primero := antes.sig
		previo, nodo := fin.sig, primero
		for range k { // el primero acabará señalando al resto
			nodo.sig, previo, nodo = previo, nodo, nodo.sig
		}
		antes.sig = previo // se engancha el tramo girado
		antes = primero    // que ahora es el último
	}
}
// @fin

func main() {
	var lista *Nodo
	for x := 8; x > 0; x-- {
		lista = &Nodo{x, lista}
	}
	for n := porTramos(lista, 3); n != nil; n = n.sig {
		if n.sig == nil {
			fmt.Println(n.valor)
		} else {
			fmt.Print(n.valor, " ")
		}
	}
}
