package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func invertir(lista []int) {
	izquierda, derecha := 0, len(lista)-1
	for izquierda < derecha {
		lista[izquierda], lista[derecha] = lista[derecha], lista[izquierda]
		izquierda++
		derecha--
	}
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
			invertir(lista)
			fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
		}
	}
}
