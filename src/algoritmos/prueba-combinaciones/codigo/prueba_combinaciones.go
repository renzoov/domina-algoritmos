package main

import (
	"fmt"
	"strings"
)

// @mostrar
func equipos(n, k int) []string {
	var hallados []string
	var probar func(faltan, desde int, equipo string)
	probar = func(faltan, desde int, equipo string) {
		if faltan == 0 {
			hallados = append(hallados, equipo)
			return
		}
		for x := desde; x <= n-faltan+1; x++ { // deja sitio para los que faltan
			probar(faltan-1, x+1, equipo+fmt.Sprint(x)) // solo mayores que x
		}
	}
	probar(k, 1, "")
	return hallados
}
// @fin

func main() {
	fmt.Println(strings.Join(equipos(4, 2), " "))
}
