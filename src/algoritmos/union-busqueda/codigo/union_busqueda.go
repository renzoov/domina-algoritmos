package main

import "fmt"

// @mostrar
type Conjuntos struct {
	padre, tam []int // tam: tamaño del grupo de cada raíz
	cuantos    int   // grupos que quedan
}

func nuevoConjuntos(n int) *Conjuntos {
	c := &Conjuntos{make([]int, n), make([]int, n), n}
	for i := range n {
		c.padre[i], c.tam[i] = i, 1
	}
	return c
}

func (c *Conjuntos) raiz(x int) int {
	for c.padre[x] != x {
		c.padre[x] = c.padre[c.padre[x]] // colgar del abuelo
		x = c.padre[x]
	}
	return x
}

// ¿Ha unido algo?
func (c *Conjuntos) une(a, b int) bool {
	a, b = c.raiz(a), c.raiz(b)
	if a == b {
		return false
	}
	if c.tam[a] < c.tam[b] {
		a, b = b, a
	}
	c.padre[b] = a // el pequeño cuelga del grande
	c.tam[a] += c.tam[b]
	c.cuantos--
	return true
}

func (c *Conjuntos) tamano(x int) int { return c.tam[c.raiz(x)] }
// @fin

func main() {
	c := nuevoConjuntos(6)
	if c.une(0, 1) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if c.une(1, 2) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if c.une(0, 2) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(c.tamano(2))
	fmt.Println(c.cuantos)
}
