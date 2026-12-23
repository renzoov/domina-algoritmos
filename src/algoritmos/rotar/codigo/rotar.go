package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
func rotar(lista []int, k int) {
	n := len(lista)
	if n == 0 {
		return
	}
	k = k % n
	if k == 0 {
		return
	}
	invertir(lista, 0, n-1)
	invertir(lista, 0, k-1)
	invertir(lista, k, n-1)
}

func invertir(lista []int, desde, hasta int) {
	for desde < hasta {
		lista[desde], lista[hasta] = lista[hasta], lista[desde]
		desde++
		hasta--
	}
}
// @fin

// Cada línea trae cuántos lugares se rota y, después, la lista
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		var numeros []int
		for _, campo := range strings.Fields(entrada.Text()) {
			n, _ := strconv.Atoi(campo)
			numeros = append(numeros, n)
		}
		lista := numeros[1:]
		rotar(lista, numeros[0])
		fmt.Println(strings.Trim(fmt.Sprint(lista), "[]"))
	}
}
