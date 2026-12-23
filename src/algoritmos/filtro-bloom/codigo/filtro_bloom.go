package main

import "fmt"

// @mostrar
type FiltroBloom struct{ bits []bool }

func nuevoFiltroBloom(m int) *FiltroBloom { return &FiltroBloom{make([]bool, m)} }

func (f *FiltroBloom) casillas(s string) [3]int {
	var r [3]int
	for i, k := range [3]int{31, 37, 41} { // tres funciones hash
		h := 0
		for _, letra := range s {
			h = (h*k + int(letra)) % 1_000_003
		}
		r[i] = h % len(f.bits)
	}
	return r
}

func (f *FiltroBloom) agrega(s string) {
	for _, i := range f.casillas(s) {
		f.bits[i] = true
	}
}

// false es seguro; true, solo quizá
func (f *FiltroBloom) quiza(s string) bool {
	for _, i := range f.casillas(s) {
		if !f.bits[i] {
			return false
		}
	}
	return true
}
// @fin

func main() {
	f := nuevoFiltroBloom(16)
	f.agrega("sol")
	f.agrega("mar")
	if f.quiza("sol") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if f.quiza("luz") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if f.quiza("rio") {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
