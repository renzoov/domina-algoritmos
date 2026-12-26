package main

import "fmt"

// @mostrar
const base, mod = 256, 1_000_003

type Huellas struct{ h, pot []int } // h[i]: huella de las i primeras letras

func nuevasHuellas(t string) Huellas {
	x := Huellas{[]int{0}, []int{1}}
	for i := range len(t) {
		x.h = append(x.h, (x.h[i]*base+int(t[i]))%mod)
		x.pot = append(x.pot, x.pot[i]*base%mod)
	}
	return x
}

func (x Huellas) tramo(i, j int) int { // huella de t[i..j), sin mirar las letras
	return (x.h[j] + mod - x.h[i]*x.pot[j-i]%mod) % mod
}
// @fin

func main() {
	x := nuevasHuellas("banana")
	for _, igual := range []bool{x.tramo(1, 4) == x.tramo(3, 6), x.tramo(0, 3) == x.tramo(1, 4)} {
		if igual {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
