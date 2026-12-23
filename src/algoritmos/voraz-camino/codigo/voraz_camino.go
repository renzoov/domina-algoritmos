package main

import "fmt"

// @mostrar
func voraz(monte []int) int { // los hijos de i son 2i + 1 y 2i + 2
	i, total := 0, monte[0]
	for 2*i+2 < len(monte) {
		izq, der := 2*i+1, 2*i+2
		if monte[izq] >= monte[der] { // el mayor de los dos que ve
			i = izq
		} else {
			i = der
		}
		total += monte[i]
	}
	return total
}

func mejor(monte []int, i int) int { // prueba los dos lados hasta el final
	if i >= len(monte) {
		return 0
	}
	return monte[i] + max(mejor(monte, 2*i+1), mejor(monte, 2*i+2))
}
// @fin

func main() {
	xs := []int{5, 9, 4, 1, 2, 3, 20}
	fmt.Println(voraz(xs))
	fmt.Println(mejor(xs, 0))
}
