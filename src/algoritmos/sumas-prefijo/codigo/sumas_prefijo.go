package main

import "fmt"

// @mostrar
type SumasPrefijo struct{ p []int } // p[i]: suma de los i primeros

func nuevoSumasPrefijo(xs []int) *SumasPrefijo {
	p := make([]int, len(xs)+1)
	for i, x := range xs {
		p[i+1] = p[i] + x
	}
	return &SumasPrefijo{p}
}

// De a hasta b, los dos incluidos
func (s *SumasPrefijo) suma(a, b int) int {
	return s.p[b+1] - s.p[a]
}
// @fin

func main() {
	s := nuevoSumasPrefijo([]int{3, 1, 4, 1, 5, 9, 2, 6})
	fmt.Println(s.suma(2, 5))
	fmt.Println(s.suma(0, 7))
}
