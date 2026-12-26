package main

import (
	"fmt"
	"strings"
)

// @mostrar
func comprime(t string) string {
	var sale strings.Builder
	for i, j := 0, 0; i < len(t); i = j {
		for j < len(t) && t[j] == t[i] {
			j++ // la racha sigue
		}
		fmt.Fprintf(&sale, "%d%c", j-i, t[i]) // cuántas y cuál
	}
	return sale.String()
}

func descomprime(c string) string {
	var sale strings.Builder
	veces := 0
	for _, x := range c {
		if x >= '0' && x <= '9' {
			veces = veces*10 + int(x-'0') // puede tener varias cifras
		} else {
			sale.WriteString(strings.Repeat(string(x), veces))
			veces = 0
		}
	}
	return sale.String()
}
// @fin

func main() {
	c := comprime(".....##....#")
	fmt.Println(c)
	fmt.Println(descomprime(c))
}
