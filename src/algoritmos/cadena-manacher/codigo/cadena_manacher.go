package main

import (
	"fmt"
	"strings"
)

// @mostrar
func palindromoMasLargo(texto string) string {
	t := "|" + strings.Join(strings.Split(texto, ""), "|") + "|" // con separadores, todos tienen una letra en el centro
	r := make([]int, len(t))                                      // r[i]: cuánto crece desde i hacia cada lado
	centro, der, m := 0, 0, 0                                     // centro y der: el que llega más a la derecha
	for i := range len(t) {
		if i < der {
			r[i] = min(der-i, r[2*centro-i]) // lo que dice su espejo
		}
		for i-r[i] > 0 && i+r[i]+1 < len(t) && t[i-r[i]-1] == t[i+r[i]+1] {
			r[i]++
		}
		if i+r[i] > der {
			centro, der = i, i+r[i]
		}
		if r[i] > r[m] {
			m = i // el mejor hasta ahora
		}
	}
	return texto[(m-r[m])/2 : (m+r[m])/2]
}
// @fin

func main() {
	fmt.Println(palindromoMasLargo("bananas"))
	fmt.Println(palindromoMasLargo("xnoonz"))
}
