package main

import (
	"fmt"
	"strings"
)

// @mostrar
func unir(palabras []string, separador string) string {
	var texto strings.Builder
	for i, palabra := range palabras {
		if i > 0 {
			texto.WriteString(separador)
		}
		texto.WriteString(palabra)
	}
	return texto.String()
}
// @fin

func main() {
	fmt.Println(unir([]string{"sol", "mar", "luz"}, "-"))
	fmt.Println(unir([]string{"pan"}, "-"))
	fmt.Println(len(unir(nil, "-")))
}
