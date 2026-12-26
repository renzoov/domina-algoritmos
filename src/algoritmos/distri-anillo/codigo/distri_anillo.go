package main

import (
	"fmt"
	"slices"
)

// @mostrar
func mezcla(texto string) int { // un hash de 31 bits, bien revuelto
	h := 2026
	for _, letra := range texto {
		h = (h*48271 + int(letra)) % 2147483647
	}
	for range 3 {
		h = (h ^ (h >> 15)) * 48271 % 2147483647
	}
	return h
}

type Punto struct {
	sitio    int
	servidor string
}

type Anillo struct{ puntos []Punto } // ordenados por sitio

func (a *Anillo) Llega(servidor string, copias int) {
	for i := range copias { // cada servidor, en muchos sitios
		a.puntos = append(a.puntos, Punto{mezcla(fmt.Sprintf("%s#%d", servidor, i)), servidor})
	}
	slices.SortFunc(a.puntos, func(p, q Punto) int { return p.sitio - q.sitio })
}

func (a *Anillo) DeQuien(clave string) string { // el primer punto siguiendo el círculo
	i, _ := slices.BinarySearchFunc(a.puntos, mezcla(clave), func(p Punto, h int) int { return p.sitio - h })
	return a.puntos[i%len(a.puntos)].servidor
}
// @fin

func main() {
	anillo := &Anillo{}
	for _, s := range "ABCD" {
		anillo.Llega(string(s), 100)
	}
	antes := map[string]string{}
	for i := range 1000 {
		c := fmt.Sprintf("clave%d", i)
		antes[c] = anillo.DeQuien(c)
	}
	anillo.Llega("E", 100)
	conResto, conAnillo := 0, 0
	for c, s := range antes {
		if mezcla(c)%4 != mezcla(c)%5 {
			conResto++
		}
		if anillo.DeQuien(c) != s {
			conAnillo++
		}
	}
	fmt.Println(conResto, conAnillo)
}
