package main

import (
	"fmt"
	"slices"
)

// @mostrar
type Par struct {
	llave int
	valor string
}

type Tabla struct {
	listas [][]Par
}

func NuevaTabla(casillas int) *Tabla {
	return &Tabla{listas: make([][]Par, casillas)}
}

// Devuelve la casilla y el puesto en su lista, o -1 si no está
func (t *Tabla) donde(llave int) (int, int) {
	c := llave % len(t.listas)
	i := slices.IndexFunc(t.listas[c], func(p Par) bool { return p.llave == llave })
	return c, i
}

func (t *Tabla) Poner(llave int, valor string) {
	c, i := t.donde(llave)
	if i >= 0 {
		t.listas[c][i].valor = valor // ya estaba: cambia el valor
	} else {
		t.listas[c] = append(t.listas[c], Par{llave, valor})
	}
}

func (t *Tabla) Buscar(llave int) (string, bool) {
	c, i := t.donde(llave)
	if i < 0 {
		return "", false
	}
	return t.listas[c][i].valor, true
}

func (t *Tabla) Borrar(llave int) {
	c, i := t.donde(llave)
	if i >= 0 {
		t.listas[c] = slices.Delete(t.listas[c], i, i+1)
	}
}
// @fin

func main() {
	tabla := NuevaTabla(5)
	tabla.Poner(12, "sol")
	tabla.Poner(22, "mar")
	tabla.Poner(7, "luz")
	valor, _ := tabla.Buscar(22)
	fmt.Println(valor)
	tabla.Borrar(22)
	valor, _ = tabla.Buscar(7)
	fmt.Println(valor)
	tabla.Poner(7, "pez")
	valor, _ = tabla.Buscar(7)
	fmt.Println(valor)
}
