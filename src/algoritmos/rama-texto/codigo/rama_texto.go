package main

import (
	"fmt"
	"strconv"
	"strings"
)

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func escribe(n *Nodo) string {
	if n == nil {
		return "-" // el hueco también se escribe
	}
	return fmt.Sprint(n.valor, " ", escribe(n.izq), " ", escribe(n.der))
}

func lee(piezas *[]string) *Nodo {
	x := (*piezas)[0]
	*piezas = (*piezas)[1:]
	if x == "-" {
		return nil
	}
	valor, _ := strconv.Atoi(x)
	izq := lee(piezas) // primero la izquierda, después la derecha
	return &Nodo{valor, izq, lee(piezas)}
}
// @fin

func main() {
	texto := escribe(&Nodo{1, &Nodo{2, nil, nil}, &Nodo{3, &Nodo{4, nil, nil}, &Nodo{5, nil, nil}}})
	fmt.Println(texto)
	piezas := strings.Fields(texto)
	fmt.Println(escribe(lee(&piezas)))
}
