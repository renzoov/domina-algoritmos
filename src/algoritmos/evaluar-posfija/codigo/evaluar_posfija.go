package main

import (
	"fmt"
	"strconv"
	"strings"
)

// @mostrar
func evaluar(expresion string) int {
	var pila []int
	for _, pieza := range strings.Fields(expresion) {
		if numero, err := strconv.Atoi(pieza); err == nil {
			pila = append(pila, numero)
			continue
		}
		n := len(pila)
		a, b := pila[n-2], pila[n-1] // el de arriba es el segundo
		pila = pila[:n-2]
		switch pieza {
		case "+":
			pila = append(pila, a+b)
		case "-":
			pila = append(pila, a-b)
		case "*":
			pila = append(pila, a*b)
		case "/":
			pila = append(pila, a/b)
		}
	}
	return pila[0]
}
// @fin

func main() {
	fmt.Println(evaluar("3 4 2 * +"))
	fmt.Println(evaluar("8 2 - 3 /"))
}
