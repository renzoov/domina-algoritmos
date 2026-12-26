package main

import (
	"fmt"
	"strings"
)

// @mostrar
func tablaZ(t string) []int {
	n := len(t)
	z := make([]int, n)
	z[0] = n
	izq, der := 0, 0 // el tramo conocido que llega más lejos: [izq, der)
	for i := 1; i < n; i++ {
		if i < der {
			z[i] = min(der-i, z[i-izq]) // se copia lo que ya se sabe
		}
		for i+z[i] < n && t[z[i]] == t[i+z[i]] {
			z[i]++ // se compara solo lo nuevo
		}
		if i+z[i] > der {
			izq, der = i, i+z[i]
		}
	}
	return z
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(tablaZ("ABABCABAB")), "[]"))
}
