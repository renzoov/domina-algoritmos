package main

import "fmt"

// @mostrar
type Estado struct { // su letra y hasta dos salidas
	letra rune
	a, b  int // -1: no hay
}
type Trozo struct{ ini, fin int }

func compila(posfija string) []Estado {
	var es []Estado
	var pila []Trozo
	nuevo := func(c rune) int { es = append(es, Estado{c, -1, -1}); return len(es) - 1 }
	saca := func() Trozo { x := pila[len(pila)-1]; pila = pila[:len(pila)-1]; return x }
	for _, c := range posfija {
		switch c {
		case '.': // una detrás de otra
			y, x := saca(), saca()
			es[x.fin].a = y.ini
			pila = append(pila, Trozo{x.ini, y.fin})
		case '|': // una u otra
			y, x := saca(), saca()
			i, f := nuevo('-'), nuevo('-')
			es[i].a, es[i].b = x.ini, y.ini
			es[x.fin].a, es[y.fin].a = f, f
			pila = append(pila, Trozo{i, f})
		case '*': // cero o más veces
			x := saca()
			i, f := nuevo('-'), nuevo('-')
			es[i].a, es[i].b = x.ini, f
			es[x.fin].a = i // la vuelta
			pila = append(pila, Trozo{i, f})
		default: // una letra
			i, f := nuevo(c), nuevo('-')
			es[i].a = f
			pila = append(pila, Trozo{i, f})
		}
	}
	return es
}
// @fin

func main() {
	ver := func(x int) string {
		if x < 0 {
			return "-"
		}
		return fmt.Sprint(x)
	}
	for i, e := range compila("ab|*c.") {
		fmt.Println(i, string(e.letra), ver(e.a), ver(e.b))
	}
}
