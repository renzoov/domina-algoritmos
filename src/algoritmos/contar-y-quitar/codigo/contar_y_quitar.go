package main

import (
	"fmt"
	"strings"
)

// @mostrar
func contar(palabras []string) map[string]int {
	veces := map[string]int{}
	for _, p := range palabras {
		veces[p]++ // si no está, empieza en 0
	}
	return veces
}

func sinRepetir(palabras []string) []string {
	vistas := map[string]bool{}
	var resultado []string
	for _, p := range palabras {
		if !vistas[p] {
			vistas[p] = true
			resultado = append(resultado, p)
		}
	}
	return resultado
}
// @fin

func main() {
	palabras := strings.Fields("sol mar sol luz mar sol")
	fmt.Println(contar(palabras)["sol"])
	fmt.Println(strings.Join(sinRepetir(palabras), " "))
}
