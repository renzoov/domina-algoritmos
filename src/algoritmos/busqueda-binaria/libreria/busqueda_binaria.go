package main

import (
	"bufio"
	"fmt"
	"os"
	"slices"
	"strconv"
	"strings"
)

// @mostrar
func buscar(lista []int, objetivo int) int {
	i, esta := slices.BinarySearch(lista, objetivo)
	if !esta {
		return -1
	}
	return i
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
		fmt.Println(buscar(numeros[1:], numeros[0]))
	}
}
