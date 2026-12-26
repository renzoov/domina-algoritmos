package main

import "fmt"

// @mostrar
type Nodo struct {
	valor int
	sig   *Nodo
}

func esPalindromo(inicio *Nodo) bool {
	lento, rapido := inicio, inicio
	for rapido != nil && rapido.sig != nil { // 1. el nodo del medio
		lento, rapido = lento.sig, rapido.sig.sig
	}
	var previo *Nodo
	for lento != nil { // 2. la segunda mitad, al revés
		lento.sig, previo, lento = previo, lento, lento.sig
	}
	for ; previo != nil; previo, inicio = previo.sig, inicio.sig { // 3. se comparan las dos mitades
		if previo.valor != inicio.valor {
			return false
		}
	}
	return true
}
// @fin

func main() {
	texto := map[bool]string{true: "si", false: "no"}
	a := &Nodo{1, &Nodo{2, &Nodo{3, &Nodo{2, &Nodo{1, nil}}}}}
	b := &Nodo{1, &Nodo{2, &Nodo{3, nil}}}
	fmt.Println(texto[esPalindromo(a)], texto[esPalindromo(b)])
}
