package main

import (
	"fmt"
	"strings"
)

// @mostrar
func cumple(formula [][]int, m int) bool { // cada bit de m es el valor de una variable
	for _, grupo := range formula {
		acierto := false
		for _, x := range grupo {
			if x > 0 {
				acierto = acierto || m>>(x-1)&1 == 1
			} else {
				acierto = acierto || m>>(-x-1)&1 == 0
			}
		}
		if !acierto {
			return false // cada grupo necesita al menos uno
		}
	}
	return true
}

func resuelve(n int, formula [][]int) (int, bool) {
	for m := range 1 << n { // todas las combinaciones de sí y no
		if cumple(formula, m) {
			return m, true
		}
	}
	return 0, false
}
// @fin

func main() {
	m, _ := resuelve(4, [][]int{{1, 2}, {-1, 3}, {-3, 4}, {-2, 4}, {-1, -4}})
	sale := []string{}
	for i := range 4 {
		sale = append(sale, fmt.Sprint(m>>i&1))
	}
	fmt.Println(strings.Join(sale, " "))
	if _, hay := resuelve(3, [][]int{{1, 2}, {-1, 3}, {-2, 3}, {-3}}); hay {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
