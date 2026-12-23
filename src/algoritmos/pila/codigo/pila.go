package main

import "fmt"

// @mostrar
type Pila[T any] struct {
	datos []T
}

func (p *Pila[T]) Vacia() bool {
	return len(p.datos) == 0
}

func (p *Pila[T]) Poner(valor T) {
	p.datos = append(p.datos, valor)
}

func (p *Pila[T]) Quitar() T {
	valor := p.Cima()
	p.datos = p.datos[:len(p.datos)-1]
	return valor
}

func (p *Pila[T]) Cima() T {
	if p.Vacia() {
		panic("la pila está vacía")
	}
	return p.datos[len(p.datos)-1]
}
// @fin

func main() {
	var pila Pila[int]
	for _, n := range []int{7, 3, 9} {
		pila.Poner(n)
	}
	fmt.Println(pila.Quitar())
	fmt.Println(pila.Cima())
}
