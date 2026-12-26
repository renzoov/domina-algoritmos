package main

import (
	"fmt"
	"strings"
)

// @mostrar
var codigo = map[rune]string{'a': "0", 'n': "10", 'b': "11"}

type Nodo struct {
	letra rune // solo en las hojas
	ramas [2]*Nodo
}

func escribe(texto string) string {
	var sale strings.Builder // sin separadores
	for _, c := range texto {
		sale.WriteString(codigo[c])
	}
	return sale.String()
}

func lee(bits string) string {
	raiz := &Nodo{} // el árbol sale de los códigos
	for letra, cod := range codigo {
		n := raiz
		for _, b := range cod {
			if n.ramas[b-'0'] == nil {
				n.ramas[b-'0'] = &Nodo{}
			}
			n = n.ramas[b-'0']
		}
		n.letra = letra
	}
	var sale strings.Builder
	n := raiz
	for _, b := range bits {
		n = n.ramas[b-'0'] // se baja una rama por bit
		if n.letra != 0 {  // hoja: una letra, y vuelta a la raíz
			sale.WriteRune(n.letra)
			n = raiz
		}
	}
	return sale.String()
}
// @fin

func main() {
	bits := escribe("banana")
	fmt.Println(bits)
	fmt.Println(lee(bits))
}
