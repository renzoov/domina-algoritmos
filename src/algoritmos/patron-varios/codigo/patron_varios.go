package main

import "fmt"

// @mostrar
type Nodo struct {
	hijos  map[byte]*Nodo
	atras  *Nodo
	acaban []string
}

func nuevoNodo() *Nodo { return &Nodo{hijos: map[byte]*Nodo{}} }

func sigue(raiz, n *Nodo, c byte) *Nodo { // no sigue: al final más largo que sirva
	for n != nil && n.hijos[c] == nil {
		n = n.atras
	}
	if n == nil {
		return raiz
	}
	return n.hijos[c]
}

func buscar(texto string, palabras ...string) []string {
	raiz := nuevoNodo()
	for _, p := range palabras { // 1. un trie con todas
		n := raiz
		for i := range len(p) {
			if n.hijos[p[i]] == nil {
				n.hijos[p[i]] = nuevoNodo()
			}
			n = n.hijos[p[i]]
		}
		n.acaban = append(n.acaban, p)
	}
	cola := []*Nodo{raiz} // 2. los enlaces, por niveles
	for len(cola) > 0 {
		n := cola[0]
		cola = cola[1:]
		for c, h := range n.hijos {
			h.atras = sigue(raiz, n.atras, c)
			h.acaban = append(h.acaban, h.atras.acaban...) // también acaban las de su enlace
			cola = append(cola, h)
		}
	}
	var sale []string
	n := raiz
	for i := range len(texto) { // 3. una sola pasada por el texto
		n = sigue(raiz, n, texto[i])
		for _, p := range n.acaban {
			sale = append(sale, fmt.Sprintf("%s en %d", p, i-len(p)+1))
		}
	}
	return sale
}
// @fin

func main() {
	for _, s := range buscar("celar", "el", "la", "cela", "lar") {
		fmt.Println(s)
	}
}
