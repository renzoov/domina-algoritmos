package main

import (
	"fmt"
	"slices"
	"strings"
)

// @mostrar
func separar(texto string, palabras map[string]bool) (string, bool) {
	n := len(texto)
	desde := make([]int, n+1) // desde[i]: dónde empieza la última palabra de los i primeros
	for i := 1; i <= n; i++ {
		desde[i] = -1 // de momento, no se puede
		for j := 0; j < i && desde[i] < 0; j++ {
			if desde[j] >= 0 && palabras[texto[j:i]] {
				desde[i] = j
			}
		}
	}
	if desde[n] < 0 {
		return "", false
	}
	sale := []string{}
	for i := n; i > 0; i = desde[i] { // de atrás hacia delante
		sale = append(sale, texto[desde[i]:i])
	}
	slices.Reverse(sale)
	return strings.Join(sale, " "), true
}
// @fin

func main() {
	r, _ := separar("panaltos", map[string]bool{"pan": true, "panal": true, "al": true, "altos": true})
	fmt.Println(r)
}
