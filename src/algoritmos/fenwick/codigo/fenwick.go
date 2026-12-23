package main

import "fmt"

// @mostrar
type Fenwick struct{ t []int }

func nuevoFenwick(xs []int) *Fenwick {
	f := &Fenwick{make([]int, len(xs)+1)} // la casilla 0 no se usa
	for i, x := range xs {
		f.agrega(i+1, x)
	}
	return f
}

// Posiciones desde 1
func (f *Fenwick) agrega(i, d int) {
	for ; i < len(f.t); i += i & -i { // el siguiente que contiene a i
		f.t[i] += d
	}
}

// Suma de los i primeros
func (f *Fenwick) primeros(i int) int {
	s := 0
	for ; i > 0; i -= i & -i { // quitar el último 1
		s += f.t[i]
	}
	return s
}
// @fin

func main() {
	f := nuevoFenwick([]int{3, 1, 4, 1, 5, 9, 2, 6})
	fmt.Println(f.primeros(6))
	f.agrega(3, 10)
	fmt.Println(f.primeros(6))
	fmt.Println(f.primeros(2))
}
