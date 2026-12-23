package main

import "fmt"

// @mostrar
type PilaDeMinimos struct {
	datos, minimos []int
}

func (p *PilaDeMinimos) Poner(valor int) {
	p.datos = append(p.datos, valor)
	if n := len(p.minimos); n > 0 {
		valor = min(valor, p.minimos[n-1])
	}
	p.minimos = append(p.minimos, valor)
}

func (p *PilaDeMinimos) Quitar() int {
	n := len(p.datos)
	valor := p.datos[n-1]
	p.datos = p.datos[:n-1]
	p.minimos = p.minimos[:n-1]
	return valor
}

func (p *PilaDeMinimos) Minimo() int {
	return p.minimos[len(p.minimos)-1]
}
// @fin

func main() {
	var pila PilaDeMinimos
	for _, n := range []int{5, 7, 3} {
		pila.Poner(n)
	}
	fmt.Println(pila.Minimo())
	pila.Quitar()
	fmt.Println(pila.Minimo())
}
