package main

import (
	"fmt"
	"maps"
	"slices"
	"strings"
)

// @mostrar
type Nodo struct {
	hijos map[rune]*Nodo
	fin   bool
}

type Trie struct{ raiz *Nodo }

func nuevoTrie(palabras []string) *Trie {
	raiz := &Nodo{hijos: map[rune]*Nodo{}}
	for _, palabra := range palabras {
		n := raiz
		for _, letra := range palabra {
			if n.hijos[letra] == nil {
				n.hijos[letra] = &Nodo{hijos: map[rune]*Nodo{}}
			}
			n = n.hijos[letra]
		}
		n.fin = true
	}
	return &Trie{raiz}
}

func (t *Trie) completar(prefijo string, limite int) []string {
	n := t.raiz
	for _, letra := range prefijo { // 1. bajar hasta el prefijo
		n = n.hijos[letra]
		if n == nil {
			return nil
		}
	}
	var sale []string
	var recorre func(n *Nodo, palabra string)
	recorre = func(n *Nodo, palabra string) { // 2. recorrer lo que cuelga
		if len(sale) == limite {
			return
		}
		if n.fin {
			sale = append(sale, palabra)
		}
		for _, letra := range slices.Sorted(maps.Keys(n.hijos)) {
			recorre(n.hijos[letra], palabra+string(letra))
		}
	}
	recorre(n, prefijo)
	return sale
}
// @fin

func main() {
	t := nuevoTrie([]string{"sol", "caso", "cama", "casa"})
	fmt.Println(strings.Join(t.completar("ca", 2), " "))
}
