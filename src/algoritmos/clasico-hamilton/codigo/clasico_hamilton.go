package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func vuelta(red [][]int) []int {
	ruta := []int{0}
	var sigue func() bool
	sigue = func() bool {
		x := ruta[len(ruta)-1]
		if len(ruta) == len(red) {
			return slices.Contains(red[x], 0) // ¿se puede volver al principio?
		}
		for _, v := range red[x] {
			if slices.Contains(ruta, v) {
				continue
			}
			ruta = append(ruta, v) // se prueba
			if sigue() {
				return true
			}
			ruta = ruta[:len(ruta)-1] // no era por ahí: se deshace
		}
		return false
	}
	if sigue() {
		return ruta
	}
	return nil
}
// @fin

func main() {
	g := [][]int{{1, 2}, {0, 2, 3}, {0, 1, 3, 4}, {1, 2, 4, 5}, {2, 3, 5}, {3, 4}}
	fmt.Println(strings.Trim(fmt.Sprint(vuelta(g)), "[]"))
}
