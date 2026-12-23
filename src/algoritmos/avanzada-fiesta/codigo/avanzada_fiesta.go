package main

import "fmt"

// @mostrar
func fiesta(hijos [][]int, alegria []int) int {
	var mira func(i int) (int, int)
	mira = func(i int) (int, int) { // devuelve dos números: si va i, y si no va
		va, noVa := alegria[i], 0
		for _, h := range hijos[i] {
			hVa, hNoVa := mira(h)
			va += hNoVa             // si va el jefe, este se queda en casa
			noVa += max(hVa, hNoVa) // si no, lo que más convenga
		}
		return va, noVa
	}
	return max(mira(0))
}
// @fin

func main() {
	hijos := [][]int{{1, 2}, {3, 4}, {5}, {}, {}, {}}
	alegria := []int{3, 9, 4, 2, 3, 8}
	fmt.Println(fiesta(hijos, alegria))
}
