package main

import "fmt"

// @mostrar
type Nodo struct {
	valor    int
	izq, der *Nodo
}

func caminos(raiz *Nodo, k int) int {
	vistas := map[int]int{0: 1} // sumas desde la raíz, solo de esta rama
	var baja func(n *Nodo, suma int) int
	baja = func(n *Nodo, suma int) int {
		if n == nil {
			return 0
		}
		suma += n.valor
		cuantos := vistas[suma-k] // caminos que acaban en n
		vistas[suma]++
		cuantos += baja(n.izq, suma) + baja(n.der, suma)
		vistas[suma]-- // al salir, se borra la huella
		return cuantos
	}
	return baja(raiz, 0)
}
// @fin

func main() {
	fmt.Println(caminos(&Nodo{10, &Nodo{5, &Nodo{3, &Nodo{3, nil, nil}, &Nodo{-2, nil, nil}}, &Nodo{2, nil, &Nodo{1, nil, nil}}}, &Nodo{-3, nil, &Nodo{11, nil, nil}}}, 8))
}
