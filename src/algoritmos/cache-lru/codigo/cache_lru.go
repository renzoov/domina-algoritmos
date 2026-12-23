package main

import "fmt"

// @mostrar
type Nodo struct {
	llave, valor int
	ant, sig     *Nodo
}

type CacheLRU struct {
	cabe   int
	nodos  map[int]*Nodo // llave -> nodo
	centro *Nodo         // centinela: después, lo más reciente
}

func nuevoCacheLRU(cabe int) *CacheLRU {
	c := &Nodo{}
	c.ant, c.sig = c, c
	return &CacheLRU{cabe, map[int]*Nodo{}, c}
}

func (c *CacheLRU) quita(n *Nodo) { n.ant.sig, n.sig.ant = n.sig, n.ant }

func (c *CacheLRU) alFrente(n *Nodo) {
	n.ant, n.sig = c.centro, c.centro.sig
	n.sig.ant = n
	c.centro.sig = n
}

func (c *CacheLRU) lee(llave int) int {
	n := c.nodos[llave]
	if n == nil {
		return -1
	}
	c.quita(n) // leer también es usar
	c.alFrente(n)
	return n.valor
}

func (c *CacheLRU) guarda(llave, valor int) {
	n := c.nodos[llave]
	if n != nil {
		c.quita(n)
		n.valor = valor
	} else {
		if len(c.nodos) == c.cabe {
			viejo := c.centro.ant // el último de la fila
			c.quita(viejo)
			delete(c.nodos, viejo.llave)
		}
		n = &Nodo{llave: llave, valor: valor}
		c.nodos[llave] = n
	}
	c.alFrente(n)
}
// @fin

func main() {
	c := nuevoCacheLRU(2)
	c.guarda(1, 10)
	c.guarda(2, 20)
	fmt.Println(c.lee(1))
	c.guarda(3, 30)
	fmt.Println(c.lee(2))
	fmt.Println(c.lee(3))
}
