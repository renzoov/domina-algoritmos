package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Monticulo struct{ datos []int }

func nuevoMonticulo() *Monticulo { return &Monticulo{} }

func (m *Monticulo) meter(x int) {
	m.datos = append(m.datos, x) // al final, para no dejar huecos
	d, i := m.datos, len(m.datos)-1
	for i > 0 {
		padre := (i - 1) / 2
		if d[padre] <= d[i] {
			break // ya está en su sitio
		}
		d[i], d[padre] = d[padre], d[i]
		i = padre
	}
}
// @fin

func main() {
	m := nuevoMonticulo()
	m.meter(5)
	m.meter(9)
	m.meter(4)
	m.meter(1)
	m.meter(2)
	fmt.Println(strings.Trim(fmt.Sprint(m.datos), "[]"))
}
