package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func busquedaBinaria(lista []int, objetivo int) int {
	izquierda, derecha := 0, len(lista)-1 // @paso inicio
	for izquierda <= derecha {
		medio := izquierda + (derecha-izquierda)/2 // @paso medio
		if lista[medio] == objetivo { // @paso comparar
			return medio // @paso encontrado
		}
		if lista[medio] < objetivo {
			izquierda = medio + 1 // @paso subir
		} else {
			derecha = medio - 1 // @paso bajar
		}
	}
	return -1 // @paso noesta
}
// @fin

// Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		campos := strings.Fields(entrada.Text())
		if len(campos) == 0 {
			continue
		}
		numeros := make([]int, len(campos))
		for i, campo := range campos {
			numeros[i], _ = strconv.Atoi(campo)
		}
		fmt.Println(busquedaBinaria(numeros[1:], numeros[0]))
	}
}
