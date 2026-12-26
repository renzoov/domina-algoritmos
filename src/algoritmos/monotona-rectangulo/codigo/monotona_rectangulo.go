package main

import "fmt"

// @mostrar
func rectangulo(barras []int) int {
	var pila []int // posiciones, de más baja a más alta
	mejor := 0
	for i := 0; i <= len(barras); i++ {
		h := 0 // el 0 final las saca a todas
		if i < len(barras) {
			h = barras[i]
		}
		for len(pila) > 0 && barras[pila[len(pila)-1]] >= h {
			alto := barras[pila[len(pila)-1]] // esta ya no puede seguir a la derecha
			pila = pila[:len(pila)-1]
			izq := 0
			if len(pila) > 0 {
				izq = pila[len(pila)-1] + 1 // justo detrás de la más baja anterior
			}
			mejor = max(mejor, alto*(i-izq))
		}
		pila = append(pila, i)
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(rectangulo([]int{2, 4, 5, 3, 1, 4}))
}
