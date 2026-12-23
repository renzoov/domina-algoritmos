package main

import "fmt"

// @mostrar
type Conjuntos struct {
	padre []int
	rango []int // altura del árbol de cada raíz
}

func nuevoConjuntos(n int) *Conjuntos {
	c := &Conjuntos{make([]int, n), make([]int, n)}
	for i := range c.padre {
		c.padre[i] = i
	}
	return c
}

func (c *Conjuntos) raiz(x int) int {
	for c.padre[x] != x {
		x = c.padre[x]
	}
	return x
}

func (c *Conjuntos) une(a, b int) {
	a, b = c.raiz(a), c.raiz(b)
	if a == b {
		return
	}
	if c.rango[a] < c.rango[b] {
		a, b = b, a // que «a» sea la más alta
	}
	c.padre[b] = a // la baja cuelga de la alta
	if c.rango[a] == c.rango[b] {
		c.rango[a]++ // solo crece si empatan
	}
}

func (c *Conjuntos) ramas(x int) int {
	n := 0
	for ; c.padre[x] != x; x = c.padre[x] {
		n++
	}
	return n
}
// @fin

func main() {
	c := nuevoConjuntos(5)
	c.une(0, 1)
	c.une(0, 2)
	c.une(0, 3)
	c.une(0, 4)
	fmt.Println(c.ramas(4))
	fmt.Println(c.ramas(0))
}
