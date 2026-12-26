package main

import (
	"fmt"
	"strings"
)

// @mostrar
type mensaje struct {
	momento int
	texto   string
}

type Red struct {
	reloj    int
	mensajes map[string][]mensaje // en orden
	siguen   map[string]map[string]bool
}

func (r *Red) Sigue(a, b string) {
	if r.siguen[a] == nil {
		r.siguen[a] = map[string]bool{}
	}
	r.siguen[a][b] = true
}

func (r *Red) Publica(quien, texto string) {
	r.reloj++
	r.mensajes[quien] = append(r.mensajes[quien], mensaje{r.reloj, texto})
}

func (r *Red) Linea(quien string, k int) (sale []string) {
	listas := [][]mensaje{r.mensajes[quien]}
	for x := range r.siguen[quien] {
		if x != quien {
			listas = append(listas, r.mensajes[x])
		}
	}
	for len(sale) < k {
		mejor, nuevo := -1, 0
		for l, xs := range listas { // el más nuevo está al final de cada lista
			if n := len(xs); n > 0 && xs[n-1].momento > nuevo {
				mejor, nuevo = l, xs[n-1].momento
			}
		}
		if mejor < 0 {
			break // no quedan mensajes
		}
		fin := len(listas[mejor]) - 1
		sale = append(sale, listas[mejor][fin].texto)
		listas[mejor] = listas[mejor][:fin]
	}
	return sale
}
// @fin

func main() {
	r := &Red{mensajes: map[string][]mensaje{}, siguen: map[string]map[string]bool{}}
	r.Sigue("ana", "luis")
	r.Sigue("ana", "eva")
	for _, m := range [][2]string{{"luis", "m1"}, {"eva", "m2"}, {"sara", "m3"}, {"luis", "m4"}, {"ana", "m5"}} {
		r.Publica(m[0], m[1])
	}
	fmt.Println(strings.Join(r.Linea("ana", 3), " "))
}
