package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func recorrido(lineas [][]int) []int { // lineas[a][b]: cuántas unen a con b
	quedan := make([][]int, len(lineas))
	inicio, impares := 0, 0
	for x, fila := range lineas {
		quedan[x] = slices.Clone(fila)
		suma := 0
		for _, c := range fila {
			suma += c
		}
		if suma%2 == 1 {
			if impares == 0 {
				inicio = x
			}
			impares++
		}
	}
	if impares > 2 {
		return nil // imposible
	}
	pila := []int{inicio}
	var camino []int
	for len(pila) > 0 {
		x := pila[len(pila)-1]
		v := slices.IndexFunc(quedan[x], func(c int) bool { return c > 0 })
		if v == -1 { // sin salida: se apunta y se retrocede
			camino = append(camino, x)
			pila = pila[:len(pila)-1]
			continue
		}
		quedan[x][v]-- // se borra la línea en los dos sentidos
		quedan[v][x]--
		pila = append(pila, v)
	}
	return camino
}
// @fin

func main() {
	g := [][]int{{0, 1, 1, 1, 0}, {1, 0, 1, 1, 0}, {1, 1, 0, 1, 1}, {1, 1, 1, 0, 1}, {0, 0, 1, 1, 0}}
	fmt.Println(strings.Trim(fmt.Sprint(recorrido(g)), "[]"))
}
