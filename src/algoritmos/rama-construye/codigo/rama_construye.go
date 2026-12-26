package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func construye(pre, ino []int) *Nodo {
	donde := map[int]int{} // dónde está cada uno en el inorden
	for i, v := range ino {
		donde[v] = i
	}
	k := 0
	var tramo func(desde, hasta int) *Nodo // los que están en ino[desde:hasta]
	tramo = func(desde, hasta int) *Nodo {
		if desde == hasta {
			return nil
		}
		v := pre[k] // la siguiente del preorden es la raíz
		k++
		izq := tramo(desde, donde[v])
		return &Nodo{v, izq, tramo(donde[v]+1, hasta)}
	}
	return tramo(0, len(ino))
}

func postorden(n *Nodo) []int {
	if n == nil {
		return nil
	}
	return append(append(postorden(n.izq), postorden(n.der)...), n.valor)
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(postorden(construye([]int{3, 9, 1, 2, 7}, []int{1, 9, 2, 3, 7}))), "[]"))
}
