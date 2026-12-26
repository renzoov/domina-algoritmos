package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Suceso struct{ maquina, que, mensaje string }

func horas(sucesos []Suceso) []int {
	reloj, enViaje := map[string]int{}, map[string]int{}
	sale := []int{}
	for _, s := range sucesos {
		antes := reloj[s.maquina]
		if s.que == "recibe" {
			antes = max(antes, enViaje[s.mensaje]) // nunca antes de que lo enviaran
		}
		reloj[s.maquina] = antes + 1
		if s.que == "envia" {
			enViaje[s.mensaje] = antes + 1 // la hora viaja con el mensaje
		}
		sale = append(sale, antes+1)
	}
	return sale
}
// @fin

func main() {
	r := horas([]Suceso{{"A", "algo", ""}, {"A", "envia", "m1"}, {"B", "algo", ""}, {"B", "recibe", "m1"},
		{"C", "algo", ""}, {"B", "envia", "m2"}, {"C", "recibe", "m2"}})
	fmt.Println(strings.Trim(fmt.Sprint(r), "[]"))
}
