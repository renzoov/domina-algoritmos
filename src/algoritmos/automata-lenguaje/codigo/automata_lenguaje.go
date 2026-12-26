package main

import (
	"fmt"
	"regexp"
	"strings"
)

// @mostrar
var fecha = regexp.MustCompile(`(\d{4})-(\d{2})-(\d{2})`) // compilada una sola vez

func fechas(texto string) []string {
	return fecha.FindAllString(texto, -1) // -1: todas
}

func darLaVuelta(texto string) string {
	return fecha.ReplaceAllString(texto, "$3/$2/$1") // cada paréntesis, por su número
}
// @fin

func main() {
	t := "del 2026-12-25 al 2027-01-06"
	fmt.Println(strings.Join(fechas(t), " "))
	fmt.Println(darLaVuelta(t))
}
