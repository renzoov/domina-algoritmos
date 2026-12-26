package main

import "fmt"

// @mostrar
type Nodo struct {
	valor   int
	vecinos []*Nodo
}

func clonar(inicio *Nodo) *Nodo {
	copia := map[*Nodo]*Nodo{inicio: {valor: inicio.valor}} // original → su copia
	pendientes := []*Nodo{inicio}
	for len(pendientes) > 0 {
		n := pendientes[len(pendientes)-1]
		pendientes = pendientes[:len(pendientes)-1]
		for _, v := range n.vecinos {
			if copia[v] == nil { // primera vez que se ve
				copia[v] = &Nodo{valor: v.valor}
				pendientes = append(pendientes, v)
			}
			copia[n].vecinos = append(copia[n].vecinos, copia[v]) // siempre se une con la copia
		}
	}
	return copia[inicio]
}
// @fin

func main() {
	nodos := []*Nodo{{valor: 1}, {valor: 2}, {valor: 3}, {valor: 4}}
	for i, vs := range [][]int{{1, 3}, {0, 2}, {1, 3}, {0, 2}} {
		for _, v := range vs {
			nodos[i].vecinos = append(nodos[i].vecinos, nodos[v])
		}
	}
	uno := clonar(nodos[0])
	for _, n := range nodos {
		n.vecinos = nil
	}
	dos, cuatro := uno.vecinos[0], uno.vecinos[1]
	for i, n := range []*Nodo{uno, dos, dos.vecinos[1], cuatro} {
		if i > 0 {
			fmt.Print(" ")
		}
		fmt.Printf("%d:%d,%d", n.valor, n.vecinos[0].valor, n.vecinos[1].valor)
	}
	fmt.Println()
}
