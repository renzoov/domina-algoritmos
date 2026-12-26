package main

import (
	"container/list"
	"fmt"
)

// @mostrar
type par struct {
	llave string
	valor int
}

type CacheLRU struct {
	cabe  int
	orden *list.List // del más antiguo al más reciente
	nodos map[string]*list.Element
}

func Nueva(cabe int) *CacheLRU {
	return &CacheLRU{cabe, list.New(), map[string]*list.Element{}}
}

func (c *CacheLRU) Lee(llave string) (int, bool) {
	n, esta := c.nodos[llave]
	if !esta {
		return 0, false
	}
	c.orden.MoveToBack(n) // leer también es usar
	return n.Value.(par).valor, true
}

func (c *CacheLRU) Guarda(llave string, valor int) {
	if n, esta := c.nodos[llave]; esta {
		c.orden.Remove(n)
	}
	c.nodos[llave] = c.orden.PushBack(par{llave, valor})
	if len(c.nodos) > c.cabe { // fuera el más antiguo
		viejo := c.orden.Remove(c.orden.Front()).(par)
		delete(c.nodos, viejo.llave)
	}
}
// @fin

func main() {
	c := Nueva(2)
	c.Guarda("a", 1)
	c.Guarda("b", 2)
	c.Lee("a")
	c.Guarda("c", 3)
	for i, k := range []string{"a", "b", "c"} {
		if i > 0 {
			fmt.Print(" ")
		}
		if v, esta := c.Lee(k); esta {
			fmt.Print(v)
		} else {
			fmt.Print("no")
		}
	}
	fmt.Println()
}
