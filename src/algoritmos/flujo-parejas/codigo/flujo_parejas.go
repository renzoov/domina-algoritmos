package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func empareja(sabe [][]int, tareas int) []int {
	dueno := slices.Repeat([]int{-1}, tareas) // quién hace cada tarea
	var coloca func(persona int, vistas []bool) bool
	coloca = func(persona int, vistas []bool) bool {
		for _, t := range sabe[persona] {
			if vistas[t] {
				continue
			}
			vistas[t] = true
			// libre, o quien la tiene puede cambiarse a otra
			if dueno[t] == -1 || coloca(dueno[t], vistas) {
				dueno[t] = persona
				return true
			}
		}
		return false
	}
	for persona := range sabe {
		coloca(persona, make([]bool, tareas))
	}
	return dueno
}
// @fin

func main() {
	g := [][]int{{0, 1}, {0}, {1, 2, 3}, {2}}
	fmt.Println(strings.Trim(fmt.Sprint(empareja(g, 4)), "[]"))
}
