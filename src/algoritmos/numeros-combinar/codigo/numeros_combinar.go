package main

import "fmt"

// @mostrar
const M = 1_000_000_007

type Combinaciones struct{ fact, inv []int }

func nuevoCombinaciones(n int) *Combinaciones {
	fact, inv := make([]int, n+1), make([]int, n+1)
	fact[0] = 1
	for i := 1; i <= n; i++ {
		fact[i] = fact[i-1] * i % M
	}
	r, b := 1, fact[n]
	for e := M - 2; e > 0; e >>= 1 {
		if e&1 == 1 {
			r = r * b % M // un solo inverso con potencia
		}
		b = b * b % M
	}
	inv[n] = r
	for i := n; i > 0; i-- {
		inv[i-1] = inv[i] * i % M // los demás, hacia atrás
	}
	return &Combinaciones{fact, inv}
}

func (t *Combinaciones) cuantas(n, k int) int {
	if k < 0 || k > n {
		return 0
	}
	return t.fact[n] * t.inv[k] % M * t.inv[n-k] % M
}
// @fin

func main() {
	tabla := nuevoCombinaciones(1000)
	fmt.Println(tabla.cuantas(5, 2))
	fmt.Println(tabla.cuantas(1000, 500))
}
