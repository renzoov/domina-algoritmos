package main

import "fmt"

// @mostrar
type Nodo struct {
	hijos map[rune]*Nodo
	pasan int // cuántas palabras pasan por aquí
}

func nuevoNodo() *Nodo { return &Nodo{hijos: map[rune]*Nodo{}} }

type Trie struct{ raiz *Nodo }

func nuevoTrie() *Trie { return &Trie{nuevoNodo()} }

func (t *Trie) insertar(palabra string) {
	n := t.raiz
	n.pasan++
	for _, letra := range palabra {
		if n.hijos[letra] == nil {
			n.hijos[letra] = nuevoNodo()
		}
		n = n.hijos[letra]
		n.pasan++
	}
}

func (t *Trie) cuantas(prefijo string) int {
	n := t.raiz
	for _, letra := range prefijo {
		n = n.hijos[letra]
		if n == nil {
			return 0
		}
	}
	return n.pasan // no hace falta mirar más abajo
}
// @fin

func main() {
	t := nuevoTrie()
	t.insertar("casa")
	t.insertar("caso")
	t.insertar("cama")
	t.insertar("sol")
	fmt.Println(t.cuantas("ca"))
	fmt.Println(t.cuantas("cas"))
	fmt.Println(t.cuantas("mi"))
}
