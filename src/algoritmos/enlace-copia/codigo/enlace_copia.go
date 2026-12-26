package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor      int
	sig, atajo *Nodo
}

func copiar(inicio *Nodo) *Nodo {
	copia := map[*Nodo]*Nodo{} // original → su copia; copia[nil] da nil
	for n := inicio; n != nil; n = n.sig {
		copia[n] = &Nodo{valor: n.valor} // 1. los nodos, sin flechas
	}
	for n := inicio; n != nil; n = n.sig { // 2. las flechas, traducidas
		copia[n].sig, copia[n].atajo = copia[n.sig], copia[n.atajo]
	}
	return copia[inicio]
}
// @fin

func main() {
	a, b, c := &Nodo{valor: 7}, &Nodo{valor: 3}, &Nodo{valor: 9}
	a.sig, b.sig, a.atajo, b.atajo, c.atajo = b, c, c, b, a
	nueva := copiar(a)
	a.valor, b.valor, c.valor = 0, 0, 0
	var sale []string
	for n := nueva; n != nil; n = n.sig {
		sale = append(sale, fmt.Sprintf("%d-%d", n.valor, n.atajo.valor))
	}
	fmt.Println(strings.Join(sale, " "))
}
