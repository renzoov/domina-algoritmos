package main

import (
	"fmt"
	"strings"
)

// @mostrar
type Monticulo struct{ datos []int }

func nuevoMonticulo(datos []int) *Monticulo { return &Monticulo{datos} } // ya cumple la regla

func (m *Monticulo) sacar() int {
	n := len(m.datos) - 1
	menor := m.datos[0]
	m.datos[0] = m.datos[n] // el último tapa el hueco
	m.datos = m.datos[:n]
	m.hundir(0)
	return menor
}

func (m *Monticulo) hundir(i int) {
	d, n := m.datos, len(m.datos)
	for 2*i+1 < n {
		h := 2*i + 1
		if h+1 < n && d[h+1] < d[h] {
			h++ // el menor de los dos hijos
		}
		if d[i] <= d[h] {
			break
		}
		d[i], d[h] = d[h], d[i]
		i = h
	}
}
// @fin

func main() {
	m := nuevoMonticulo([]int{1, 4, 2, 9, 5, 7, 3})
	fmt.Println(m.sacar())
	fmt.Println(m.sacar())
	fmt.Println(m.sacar())
	fmt.Println(strings.Trim(fmt.Sprint(m.datos), "[]"))
}
