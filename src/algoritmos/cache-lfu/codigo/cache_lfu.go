package main

import (
	"container/list"
	"fmt"
)

// @mostrar
type Dato struct{ llave, valor, usos int }

type CacheLFU struct {
	cabe, menos int                   // menos: el menor número de usos
	nodos       map[int]*list.Element // llave -> su sitio en un grupo
	grupo       map[int]*list.List    // usos -> datos, por antigüedad
}

func nuevoCacheLFU(cabe int) *CacheLFU {
	return &CacheLFU{cabe, 0, map[int]*list.Element{}, map[int]*list.List{}}
}

func (c *CacheLFU) mete(d Dato) {
	if c.grupo[d.usos] == nil {
		c.grupo[d.usos] = list.New()
	}
	c.nodos[d.llave] = c.grupo[d.usos].PushBack(d)
}

// Pasa al grupo siguiente
func (c *CacheLFU) usa(e *list.Element, valor int) {
	d := e.Value.(Dato)
	g := c.grupo[d.usos]
	g.Remove(e)
	if g.Len() == 0 && c.menos == d.usos {
		c.menos++
	}
	c.mete(Dato{d.llave, valor, d.usos + 1})
}

func (c *CacheLFU) lee(llave int) int {
	e := c.nodos[llave]
	if e == nil {
		return -1
	}
	v := e.Value.(Dato).valor
	c.usa(e, v)
	return v
}

func (c *CacheLFU) guarda(llave, valor int) {
	if e := c.nodos[llave]; e != nil {
		c.usa(e, valor)
		return
	}
	if len(c.nodos) == c.cabe {
		g := c.grupo[c.menos]
		viejo := g.Remove(g.Front()).(Dato) // el más antiguo
		delete(c.nodos, viejo.llave)
	}
	c.mete(Dato{llave, valor, 1})
	c.menos = 1
}
// @fin

func main() {
	c := nuevoCacheLFU(2)
	c.guarda(1, 10)
	c.guarda(2, 20)
	fmt.Println(c.lee(1))
	c.guarda(3, 30)
	fmt.Println(c.lee(2))
	fmt.Println(c.lee(3))
	c.guarda(4, 40)
	fmt.Println(c.lee(1))
}
