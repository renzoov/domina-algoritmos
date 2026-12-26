package main

import (
	"fmt"
	"math"
)

// @mostrar
func aprende(xs, ys []float64, pasos int, ritmo float64) (w, b float64) { // empieza en 0 y 0: sin saber nada
	n := float64(len(xs))
	for range pasos {
		bajaW, bajaB := 0.0, 0.0
		for i, x := range xs {
			e := w*x + b - ys[i] // cuánto se pasa en este ejemplo
			bajaW += 2 * e * x / n
			bajaB += 2 * e / n
		}
		w -= ritmo * bajaW // un paso cuesta abajo
		b -= ritmo * bajaB
	}
	return
}
// @fin

func main() {
	for _, pasos := range []int{10, 1000} {
		w, b := aprende([]float64{1, 2, 3, 4}, []float64{3, 5, 7, 9}, pasos, 0.05)
		fmt.Println(math.Round(w*100), math.Round(b*100))
	}
}
