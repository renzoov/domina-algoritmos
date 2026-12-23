package main

import "fmt"

// @mostrar
type Nodo struct {
	valor     int
	siguiente *Nodo
}

type Cola struct {
	frente, final *Nodo
}

func (c *Cola) Meter(valor int) {
	nuevo := &Nodo{valor: valor}
	if c.final == nil {
		c.frente = nuevo // estaba vacía
	} else {
		c.final.siguiente = nuevo
	}
	c.final = nuevo
}

func (c *Cola) Sacar() int {
	if c.frente == nil {
		panic("la cola está vacía")
	}
	valor := c.frente.valor
	c.frente = c.frente.siguiente
	if c.frente == nil {
		c.final = nil // se quedó vacía
	}
	return valor
}
// @fin

func main() {
	var cola Cola
	cola.Meter(7)
	cola.Meter(3)
	fmt.Println(cola.Sacar())
	fmt.Println(cola.Sacar())
	cola.Meter(9)
	fmt.Println(cola.Sacar())
}
