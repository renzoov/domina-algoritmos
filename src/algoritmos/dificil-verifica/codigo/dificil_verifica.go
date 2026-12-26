package main

import "fmt"

// @mostrar
func comprueba(numeros, grupo []int, objetivo int) bool { // rápido: una pasada
	suma := 0
	for _, i := range grupo {
		suma += numeros[i]
	}
	return suma == objetivo
}

func busca(numeros []int, objetivo int) ([]int, int) { // lento: hasta 2^n grupos
	total := 1 << len(numeros)
	for m := range total { // cada número en binario es un grupo
		grupo := []int{}
		for i := range numeros {
			if m>>i&1 == 1 {
				grupo = append(grupo, i)
			}
		}
		if comprueba(numeros, grupo, objetivo) {
			return grupo, m + 1
		}
	}
	return nil, total
}
// @fin

func main() {
	xs := []int{14, 23, 8, 31, 17, 42, 5, 29}
	grupo, probados := busca(xs, 130)
	for k, i := range grupo {
		if k > 0 {
			fmt.Print(" ")
		}
		fmt.Print(xs[i])
	}
	fmt.Println()
	fmt.Println(probados)
	if comprueba(xs, grupo, 130) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
