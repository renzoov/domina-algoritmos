package main

import (
	"fmt"
	"math"
	"math/bits"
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

func distintos(visitas []string, m int) int {
	racha := make([]int, m)
	for _, v := range visitas {
		h := mezcla(v)
		grupo, resto := h%m, h/m
		r := min(24, 1+bits.TrailingZeros(uint(resto))) // ceros seguidos al final, más uno
		racha[grupo] = max(racha[grupo], r)             // solo se guarda la mejor racha
	}
	suma, vacios := 0.0, 0
	for _, r := range racha {
		suma += math.Pow(2, float64(-r))
		if r == 0 {
			vacios++
		}
	}
	n := float64(m)
	total := 0.7183 * n * n / suma
	if total <= 2.5*n && vacios > 0 {
		total = n * math.Log(n/float64(vacios)) // con pocos, se cuentan los grupos vacíos
	}
	return int(math.Round(total))
}
// @fin

func main() {
	haz := func(n int) (xs []string) {
		for i := range 2 * n {
			xs = append(xs, fmt.Sprintf("visita%d", i%n))
		}
		return
	}
	fmt.Println(distintos(haz(1000), 256), distintos(haz(20000), 256))
}
