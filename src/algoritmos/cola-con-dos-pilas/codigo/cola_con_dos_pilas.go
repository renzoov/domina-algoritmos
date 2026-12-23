package main

import "fmt"

// @mostrar
type Cola struct {
	entrada, salida []int
}

func (c *Cola) Meter(valor int) {
	c.entrada = append(c.entrada, valor)
}

func (c *Cola) Sacar() int {
	if len(c.salida) == 0 { // solo si está vacía
		for i := len(c.entrada) - 1; i >= 0; i-- {
			c.salida = append(c.salida, c.entrada[i])
		}
		c.entrada = c.entrada[:0]
	}
	ultimo := len(c.salida) - 1
	valor := c.salida[ultimo]
	c.salida = c.salida[:ultimo]
	return valor
}
// @fin

func main() {
	var cola Cola
	for _, n := range []int{1, 2, 3} {
		cola.Meter(n)
	}
	fmt.Println(cola.Sacar())
	cola.Meter(4)
	for range 3 {
		fmt.Println(cola.Sacar())
	}
}
