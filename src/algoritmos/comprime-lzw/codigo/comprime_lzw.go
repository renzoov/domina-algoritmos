package main

import (
	"fmt"
	"strings"
)

// @mostrar
func comprime(t, letras string) []int {
	dic := map[string]int{}
	for _, c := range letras {
		dic[string(c)] = len(dic)
	}
	var sale []int
	w := ""
	for _, r := range t {
		c := string(r)
		if _, esta := dic[w+c]; esta {
			w += c // se alarga mientras se conozca
			continue
		}
		sale = append(sale, dic[w])
		dic[w+c] = len(dic) // entrada nueva: lo conocido y una letra más
		w = c
	}
	return append(sale, dic[w])
}

func descomprime(codigos []int, letras string) string {
	dic := strings.Split(letras, "")
	w := dic[codigos[0]]
	sale := w
	for _, k := range codigos[1:] {
		e := w + w[:1] // el código que aún se está creando
		if k < len(dic) {
			e = dic[k]
		}
		sale += e
		dic = append(dic, w+e[:1]) // la misma entrada que creó el otro
		w = e
	}
	return sale
}
// @fin

func main() {
	c := comprime("ABABABA", "AB")
	fmt.Println(strings.Trim(fmt.Sprint(c), "[]"))
	fmt.Println(descomprime(c, "AB"))
}
