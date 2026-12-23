package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func mayor(lista []int) int {
	candidato := lista[0]
	for _, numero := range lista {
		if numero > candidato {
			candidato = numero
		}
	}
	return candidato
}
// @fin

// Cada línea de la entrada trae una lista
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		var lista []int
		for _, campo := range strings.Fields(entrada.Text()) {
			n, _ := strconv.Atoi(campo)
			lista = append(lista, n)
		}
		if len(lista) > 0 {
			fmt.Println(mayor(lista))
		}
	}
}
