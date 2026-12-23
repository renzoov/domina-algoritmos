package main

import (
	"fmt"
	"math/rand/v2"
	"strings"
)

// @mostrar
const niveles = 16

type Nodo struct {
	valor int
	sig   []*Nodo // el siguiente en cada nivel
}

type SkipList struct{ cabeza *Nodo }

func nuevoSkipList() *SkipList {
	return &SkipList{&Nodo{sig: make([]*Nodo, niveles)}}
}

// El último menor que x, por nivel
func (s *SkipList) anteriores(x int) [niveles]*Nodo {
	var ant [niveles]*Nodo
	n := s.cabeza
	for k := niveles - 1; k >= 0; k-- {
		for n.sig[k] != nil && n.sig[k].valor < x {
			n = n.sig[k]
		}
		ant[k] = n // y se baja un nivel
	}
	return ant
}

func (s *SkipList) insertar(x int) {
	ant, alto := s.anteriores(x), 1
	for alto < niveles && rand.IntN(2) == 0 { // una moneda
		alto++
	}
	nuevo := &Nodo{x, make([]*Nodo, alto)}
	for k := range alto {
		nuevo.sig[k] = ant[k].sig[k]
		ant[k].sig[k] = nuevo
	}
}

func (s *SkipList) esta(x int) bool {
	n := s.anteriores(x)[0].sig[0]
	return n != nil && n.valor == x
}

// El nivel 0 los tiene todos
func (s *SkipList) valores() []int {
	var r []int
	for n := s.cabeza.sig[0]; n != nil; n = n.sig[0] {
		r = append(r, n.valor)
	}
	return r
}
// @fin

func main() {
	s := nuevoSkipList()
	s.insertar(19)
	s.insertar(3)
	s.insertar(26)
	s.insertar(7)
	s.insertar(12)
	if s.esta(19) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if s.esta(20) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	fmt.Println(strings.Trim(fmt.Sprint(s.valores()), "[]"))
}
