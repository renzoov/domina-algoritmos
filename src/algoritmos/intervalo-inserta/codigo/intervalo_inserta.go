package main

import "fmt"

// @mostrar
type Rato struct{ desde, hasta int }

func inserta(ratos []Rato, nuevo Rato) []Rato {
	i, sale := 0, []Rato{}
	for i < len(ratos) && ratos[i].hasta < nuevo.desde { // acaban antes: iguales
		sale = append(sale, ratos[i])
		i++
	}
	for i < len(ratos) && ratos[i].desde <= nuevo.hasta { // se tocan: se pegan al nuevo
		nuevo.desde = min(nuevo.desde, ratos[i].desde)
		nuevo.hasta = max(nuevo.hasta, ratos[i].hasta)
		i++
	}
	sale = append(sale, nuevo)
	return append(sale, ratos[i:]...) // empiezan después: iguales
}
// @fin

func main() {
	for i, r := range inserta([]Rato{{1, 2}, {3, 5}, {6, 7}, {8, 10}, {12, 16}}, Rato{4, 8}) {
		if i > 0 {
			fmt.Print(" ")
		}
		fmt.Printf("%d-%d", r.desde, r.hasta)
	}
	fmt.Println()
}
