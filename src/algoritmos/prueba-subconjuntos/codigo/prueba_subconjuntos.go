package main

import (
	"fmt"
	"strings"
)

// @mostrar
func bolsas(cosas []string) []string {
	var halladas, bolsa []string
	var decidir func(k int)
	decidir = func(k int) {
		if k == len(cosas) { // todo decidido
			if len(bolsa) == 0 {
				halladas = append(halladas, "nada")
			} else {
				halladas = append(halladas, strings.Join(bolsa, "+"))
			}
			return
		}
		bolsa = append(bolsa, cosas[k]) // sí lo llevo
		decidir(k + 1)
		bolsa = bolsa[:len(bolsa)-1] // deshacer
		decidir(k + 1)               // no lo llevo
	}
	decidir(0)
	return halladas
}
// @fin

func main() {
	xs := []string{"pan", "uva", "sal"}
	fmt.Println(strings.Join(bolsas(xs), " "))
}
