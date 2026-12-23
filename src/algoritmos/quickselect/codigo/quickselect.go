package main

import "fmt"

// @mostrar
func particion(lista []int, desde, hasta int) int {
	medio := desde + (hasta-desde)/2 // el pivote, del medio al final
	lista[medio], lista[hasta] = lista[hasta], lista[medio]
	i := desde
	for j := desde; j < hasta; j++ {
		if lista[j] < lista[hasta] {
			lista[i], lista[j] = lista[j], lista[i]
			i++
		}
	}
	lista[i], lista[hasta] = lista[hasta], lista[i]
	return i
}

func kMenor(lista []int, k int) int {
	desde, hasta := 0, len(lista)-1
	for {
		p := particion(lista, desde, hasta)
		switch {
		case p == k-1:
			return lista[p]
		case p < k-1:
			desde = p + 1 // está a la derecha
		default:
			hasta = p - 1 // está a la izquierda
		}
	}
}
// @fin

func main() {
	fmt.Println(kMenor([]int{6, 2, 8, 1, 7, 3, 4}, 3))
	fmt.Println(kMenor([]int{6, 2, 8, 1, 7, 3, 4}, 6))
}
