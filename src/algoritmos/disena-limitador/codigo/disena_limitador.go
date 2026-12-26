package main

import (
	"fmt"
	"strings"
)

// @mostrar
type cubo struct{ fichas, antes float64 }

type Limitador struct {
	caben, porSegundo float64
	cubos             map[string]cubo
}

func (l *Limitador) DejaPasar(quien string, ahora float64) bool {
	c, esta := l.cubos[quien]
	if !esta {
		c = cubo{l.caben, ahora}
	}
	c.fichas = min(l.caben, c.fichas+(ahora-c.antes)*l.porSegundo) // las que han caído desde entonces
	c.antes = ahora
	pasa := c.fichas >= 1
	if pasa {
		c.fichas-- // pasar gasta una
	}
	l.cubos[quien] = c
	return pasa
}
// @fin

func main() {
	l := &Limitador{3, 1, map[string]cubo{}}
	sale := []string{}
	for _, t := range []float64{0, 0, 0, 0, 1, 1, 5} {
		sale = append(sale, map[bool]string{true: "si", false: "no"}[l.DejaPasar("ana", t)])
	}
	fmt.Println(strings.Join(sale, " "))
}
