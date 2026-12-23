package main

import "fmt"

// @mostrar
const libre, borrada = -1, -2 // las llaves son 0 o más

type Conjunto struct {
	datos []int
}

func NuevoConjunto(casillas int) *Conjunto {
	datos := make([]int, casillas)
	for i := range datos {
		datos[i] = libre
	}
	return &Conjunto{datos}
}

func (t *Conjunto) Buscar(llave int) int {
	for i := range t.datos {
		c := (llave + i) % len(t.datos)
		if t.datos[c] == llave {
			return c
		}
		if t.datos[c] == libre {
			return -1 // aquí se corta el camino
		}
	}
	return -1
}

func (t *Conjunto) Meter(llave int) bool {
	if t.Buscar(llave) >= 0 {
		return true
	}
	for i := range t.datos {
		c := (llave + i) % len(t.datos)
		if t.datos[c] < 0 { // libre o borrada
			t.datos[c] = llave
			return true
		}
	}
	return false // está llena
}

func (t *Conjunto) Borrar(llave int) {
	if c := t.Buscar(llave); c >= 0 {
		t.datos[c] = borrada
	}
}
// @fin

func main() {
	tabla := NuevoConjunto(7)
	for _, n := range []int{10, 17, 4} {
		tabla.Meter(n)
	}
	tabla.Borrar(17)
	for _, n := range []int{4, 17} {
		if tabla.Buscar(n) >= 0 {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
