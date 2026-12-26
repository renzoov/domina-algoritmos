package main

import "fmt"

// @mostrar
type Nodo struct {
	valor int
	sig   *Nodo
}

func entrada(inicio *Nodo) *Nodo {
	lento, rapido := inicio, inicio
	for rapido != nil && rapido.sig != nil {
		lento, rapido = lento.sig, rapido.sig.sig
		if lento == rapido { // hay ciclo
			otro := inicio
			for otro != lento { // los dos, de uno en uno
				otro, lento = otro.sig, lento.sig
			}
			return otro
		}
	}
	return nil
}
// @fin

func main() {
	ultimo := &Nodo{6, nil}
	tres := &Nodo{3, &Nodo{4, &Nodo{5, ultimo}}}
	ultimo.sig = tres
	fmt.Println(entrada(&Nodo{1, &Nodo{2, tres}}).valor)
}
