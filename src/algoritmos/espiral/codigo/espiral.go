package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func espiral(matriz [][]int) []int {
	var resultado []int
	arriba, abajo := 0, len(matriz)-1
	izquierda, derecha := 0, len(matriz[0])-1
	for arriba <= abajo && izquierda <= derecha {
		for c := izquierda; c <= derecha; c++ {
			resultado = append(resultado, matriz[arriba][c])
		}
		arriba++
		for f := arriba; f <= abajo; f++ {
			resultado = append(resultado, matriz[f][derecha])
		}
		derecha--
		if arriba <= abajo {
			for c := derecha; c >= izquierda; c-- {
				resultado = append(resultado, matriz[abajo][c])
			}
			abajo--
		}
		if izquierda <= derecha {
			for f := abajo; f >= arriba; f-- {
				resultado = append(resultado, matriz[f][izquierda])
			}
			izquierda++
		}
	}
	return resultado
}
// @fin

// Cada línea trae las filas, las columnas y los números de la matriz
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		var numeros []int
		for _, campo := range strings.Fields(entrada.Text()) {
			n, _ := strconv.Atoi(campo)
			numeros = append(numeros, n)
		}
		columnas := numeros[1]
		var matriz [][]int
		for i := 2; i < len(numeros); i += columnas {
			matriz = append(matriz, numeros[i:i+columnas])
		}
		fmt.Println(strings.Trim(fmt.Sprint(espiral(matriz)), "[]"))
	}
}
