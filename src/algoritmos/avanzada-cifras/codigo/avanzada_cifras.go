package main

import "fmt"

// @mostrar
func sinCuatro(n int) int {
	libres, pegado := 0, true // los que ya van por debajo, y si el límite sigue valiendo
	for _, letra := range fmt.Sprint(n) {
		cifra := int(letra - '0')
		libres *= 9 // a los libres les vale cualquiera menos el 4
		if pegado {
			libres += cifra // las menores que la del límite
			if cifra > 4 {
				libres-- // sin el 4
			}
		}
		pegado = pegado && cifra != 4
	}
	if pegado {
		libres++ // el propio límite, si no lleva ningún 4
	}
	return libres
}
// @fin

func main() {
	fmt.Println(sinCuatro(2745))
	fmt.Println(sinCuatro(1000000000))
}
