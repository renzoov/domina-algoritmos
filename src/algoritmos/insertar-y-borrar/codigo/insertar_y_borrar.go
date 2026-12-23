package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func insertar(lista []int, cantidad, posicion, valor int) {
	for i := cantidad; i > posicion; i-- {
		lista[i] = lista[i-1]
	}
	lista[posicion] = valor
}

func borrar(lista []int, cantidad, posicion int) {
	for i := posicion; i < cantidad-1; i++ {
		lista[i] = lista[i+1]
	}
}
// @fin

// Cada línea trae «insertar posición valor lista» o «borrar posición lista»
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		campos := strings.Fields(entrada.Text())
		var numeros []int
		for _, campo := range campos[1:] {
			n, _ := strconv.Atoi(campo)
			numeros = append(numeros, n)
		}
		if campos[0] == "insertar" {
			cantidad := len(numeros) - 2
			lista := append(numeros[2:], 0)
			insertar(lista, cantidad, numeros[0], numeros[1])
			fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
		} else {
			lista := numeros[1:]
			borrar(lista, len(lista), numeros[0])
			fmt.Println(strings.Trim(fmt.Sprint(lista[:len(lista)-1]), "[]"))
		}
	}
}
