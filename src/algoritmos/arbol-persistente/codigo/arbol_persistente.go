package main

import "fmt"

// @mostrar
type Nodo struct { // después de crearlo, nadie lo cambia
	valor    int
	izq, der *Nodo
}

type Versiones struct {
	raices  []*Nodo
	creados int
}

func nuevoVersiones() *Versiones {
	return &Versiones{raices: []*Nodo{nil}} // la versión 0, vacía
}

// Un árbol nuevo que tiene x
func (v *Versiones) con(n *Nodo, x int) *Nodo {
	v.creados++
	if n == nil {
		return &Nodo{valor: x}
	}
	if x < n.valor {
		return &Nodo{n.valor, v.con(n.izq, x), n.der}
	}
	return &Nodo{n.valor, n.izq, v.con(n.der, x)}
}

func (v *Versiones) inserta(x int) {
	v.raices = append(v.raices, v.con(v.raices[len(v.raices)-1], x))
}

func (v *Versiones) esta(version, x int) bool {
	n := v.raices[version]
	for n != nil && n.valor != x {
		if x < n.valor {
			n = n.izq
		} else {
			n = n.der
		}
	}
	return n != nil
}
// @fin

func main() {
	v := nuevoVersiones()
	v.inserta(4)
	v.inserta(2)
	v.inserta(6)
	v.inserta(8)
	if v.esta(3, 8) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if v.esta(4, 8) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(v.creados)
}
