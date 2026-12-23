package main

import "fmt"

// @mostrar
type Conjuntos struct{ padre []int }

func nuevoConjuntos(n int) *Conjuntos {
	padre := make([]int, n)
	for i := range padre {
		padre[i] = i // cada uno, solo en su grupo
	}
	return &Conjuntos{padre}
}

func (c *Conjuntos) raiz(x int) int {
	for c.padre[x] != x { // la raíz es su propio padre
		x = c.padre[x]
	}
	return x
}

func (c *Conjuntos) une(a, b int) { c.padre[c.raiz(a)] = c.raiz(b) }

func (c *Conjuntos) juntos(a, b int) bool { return c.raiz(a) == c.raiz(b) }
// @fin

func main() {
	c := nuevoConjuntos(6)
	c.une(0, 1)
	c.une(2, 3)
	c.une(1, 3)
	if c.juntos(0, 2) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if c.juntos(0, 5) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
