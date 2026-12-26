package main

import (
	"fmt"
	"math"
)

// @mostrar
type PilaMin [][2]int // parejas: valor y mínimo hasta ahí

func (p PilaMin) Minimo() int {
	if len(p) == 0 {
		return math.MaxInt
	}
	return p[len(p)-1][1]
}

func (p *PilaMin) Poner(x int) { *p = append(*p, [2]int{x, min(x, p.Minimo())}) }

func (p *PilaMin) Quitar() int {
	fin := len(*p) - 1
	x := (*p)[fin][0]
	*p = (*p)[:fin]
	return x
}

type ColaMin struct{ entra, sale PilaMin }

func (c *ColaMin) Poner(x int) { c.entra.Poner(x) }

func (c *ColaMin) Quitar() int {
	if len(c.sale) == 0 { // se da la vuelta solo cuando hace falta
		for len(c.entra) > 0 {
			c.sale.Poner(c.entra.Quitar())
		}
	}
	return c.sale.Quitar()
}

func (c *ColaMin) Minimo() int { return min(c.entra.Minimo(), c.sale.Minimo()) }
// @fin

func main() {
	c := &ColaMin{}
	for _, x := range []int{5, 3, 4} {
		c.Poner(x)
	}
	fmt.Println(c.Minimo())
	fmt.Println(c.Quitar(), c.Quitar())
	fmt.Println(c.Minimo())
}
