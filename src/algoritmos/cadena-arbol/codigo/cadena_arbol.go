package main

import "fmt"

// @mostrar
type Nodo struct {
	hijos map[byte]*Nodo
	veces int // cuántos sufijos pasan por aquí
}

func nuevoNodo() *Nodo { return &Nodo{hijos: map[byte]*Nodo{}} }

func trieDeSufijos(t string) (raiz *Nodo, distintos int) {
	raiz = nuevoNodo()
	for i := range len(t) { // cada sufijo, como una palabra
		n := raiz
		for j := i; j < len(t); j++ {
			if n.hijos[t[j]] == nil {
				n.hijos[t[j]] = nuevoNodo()
				distintos++ // un trozo que no había salido
			}
			n = n.hijos[t[j]]
			n.veces++
		}
	}
	return raiz, distintos
}

func cuantasVeces(raiz *Nodo, patron string) int {
	n := raiz
	for i := range len(patron) {
		if n = n.hijos[patron[i]]; n == nil {
			return 0
		}
	}
	return n.veces
}
// @fin

func main() {
	raiz, distintos := trieDeSufijos("banana")
	fmt.Println(cuantasVeces(raiz, "ana"))
	fmt.Println(cuantasVeces(raiz, "nab"))
	fmt.Println(distintos)
}
