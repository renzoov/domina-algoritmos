package main

import "fmt"

func main() {
	tesoros := map[Punto]string{{2, 3}: "vacio", {5, 1}: "mapa"}
	tesoros[Punto{2, 3}] = "cofre"
	fmt.Println(tesoros[Punto{2, 3}])
	fmt.Println(len(tesoros))
}

// @mostrar
// Dos puntos con los mismos campos son iguales: ya sirve de llave
type Punto struct {
	x, y int
}
// @fin
