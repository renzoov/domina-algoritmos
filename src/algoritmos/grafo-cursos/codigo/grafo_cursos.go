package main

import (
	"fmt"
	"maps"
)

// @mostrar
func necesarios(n int, requisitos [][2]int) []map[int]bool {
	abre := make([][]int, n) // qué cursos abre cada uno
	faltan := make([]int, n)
	for _, r := range requisitos {
		abre[r[0]] = append(abre[r[0]], r[1])
		faltan[r[1]]++
	}
	previos := make([]map[int]bool, n) // todo lo que hace falta para cada uno
	var listos []int
	for c := range n {
		previos[c] = map[int]bool{}
		if faltan[c] == 0 {
			listos = append(listos, c)
		}
	}
	for i := 0; i < len(listos); i++ { // la lista crece mientras se recorre
		c := listos[i]
		for _, d := range abre[c] {
			maps.Copy(previos[d], previos[c]) // hereda lo de c…
			previos[d][c] = true              // …y el propio c
			if faltan[d]--; faltan[d] == 0 {
				listos = append(listos, d)
			}
		}
	}
	if len(listos) < n {
		return nil // se piden en círculo
	}
	return previos
}
// @fin

func main() {
	p := necesarios(5, [][2]int{{0, 1}, {1, 3}, {0, 2}, {3, 4}})
	texto := map[bool]string{true: "si", false: "no"}
	fmt.Println(texto[p[4][0]], texto[p[4][2]])
}
