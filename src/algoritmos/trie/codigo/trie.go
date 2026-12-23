package main

import "fmt"

// @mostrar
type Nodo struct {
	hijos map[rune]*Nodo // letra -> nodo
	fin   bool           // ¿termina aquí una palabra?
}

func nuevoNodo() *Nodo { return &Nodo{hijos: map[rune]*Nodo{}} }

type Trie struct{ raiz *Nodo }

func nuevoTrie() *Trie { return &Trie{nuevoNodo()} }

func (t *Trie) insertar(palabra string) {
	n := t.raiz
	for _, letra := range palabra {
		if n.hijos[letra] == nil {
			n.hijos[letra] = nuevoNodo()
		}
		n = n.hijos[letra]
	}
	n.fin = true
}

func (t *Trie) esta(palabra string) bool {
	n := t.raiz
	for _, letra := range palabra {
		n = n.hijos[letra]
		if n == nil {
			return false // no sigue ningún camino
		}
	}
	return n.fin // ¿palabra o solo prefijo?
}
// @fin

func main() {
	t := nuevoTrie()
	t.insertar("casa")
	t.insertar("caso")
	t.insertar("sol")
	if t.esta("caso") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if t.esta("cas") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if t.esta("sola") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
