package main

import "fmt"

// @mostrar
func sigue(n int) int { // la «flecha» de n
	s := 0
	for ; n > 0; n /= 10 {
		s += (n % 10) * (n % 10)
	}
	return s
}

func llegaAUno(n int) bool {
	lento, rapido := sigue(n), sigue(sigue(n))
	for lento != rapido { // siempre acaban en un ciclo
		lento = sigue(lento)
		rapido = sigue(sigue(rapido))
	}
	return lento == 1 // el del 1 se señala a sí mismo
}
// @fin

func main() {
	texto := map[bool]string{true: "si", false: "no"}
	fmt.Println(texto[llegaAUno(19)], texto[llegaAUno(4)])
}
