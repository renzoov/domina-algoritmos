package main

import "fmt"

// @mostrar
type Nodo struct {
	hijos map[byte]*Nodo
	fin   bool
}

type Trie struct{ raiz *Nodo }

func nuevoTrie(palabras []string) *Trie {
	raiz := &Nodo{hijos: map[byte]*Nodo{}}
	for _, palabra := range palabras {
		n := raiz
		for i := range len(palabra) {
			if n.hijos[palabra[i]] == nil {
				n.hijos[palabra[i]] = &Nodo{hijos: map[byte]*Nodo{}}
			}
			n = n.hijos[palabra[i]]
		}
		n.fin = true
	}
	return &Trie{raiz}
}

func (t *Trie) borrar(palabra string) { t.raiz.quita(palabra) }

func (n *Nodo) quita(resto string) bool { // ¿ya no hace falta este nodo?
	if resto == "" {
		n.fin = false
	} else {
		h := n.hijos[resto[0]]
		if h == nil {
			return false // la palabra no estaba
		}
		if h.quita(resto[1:]) {
			delete(n.hijos, resto[0])
		}
	}
	return !n.fin && len(n.hijos) == 0
}

func (t *Trie) nodos() int { return t.raiz.cuenta() } // sin contar la raíz

func (n *Nodo) cuenta() int {
	c := 0
	for _, h := range n.hijos {
		c += 1 + h.cuenta()
	}
	return c
}
// @fin

func main() {
	t := nuevoTrie([]string{"sol", "sola"})
	fmt.Println(t.nodos())
	t.borrar("sola")
	fmt.Println(t.nodos())
	t.borrar("sol")
	fmt.Println(t.nodos())
}
