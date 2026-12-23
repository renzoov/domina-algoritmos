package main

import "fmt"

// @mostrar
type Cola struct {
	datos            []int
	frente, cantidad int
}

func NuevaCola(capacidad int) *Cola {
	return &Cola{datos: make([]int, capacidad)}
}

func (c *Cola) Meter(valor int) bool {
	if c.cantidad == len(c.datos) {
		return false // está llena
	}
	c.datos[(c.frente+c.cantidad)%len(c.datos)] = valor
	c.cantidad++
	return true
}

func (c *Cola) Sacar() int {
	if c.cantidad == 0 {
		panic("la cola está vacía")
	}
	valor := c.datos[c.frente]
	c.frente = (c.frente + 1) % len(c.datos)
	c.cantidad--
	return valor
}
// @fin

func main() {
	cola := NuevaCola(3)
	for _, n := range []int{7, 3, 9} {
		cola.Meter(n)
	}
	fmt.Println(cola.Sacar())
	cola.Meter(5)
	for cola.cantidad > 0 {
		fmt.Println(cola.Sacar())
	}
}
