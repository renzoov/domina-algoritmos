package main

import "fmt"

// @mostrar
type Flecha struct {
	desde int
	letra rune
}

var flechas = map[Flecha][]int{{0, 'a'}: {0, 1}, {0, 'b'}: {0}, {1, 'b'}: {2}} // con la a, del 0 salen dos

type Conjunto [3]bool // qué estados están encendidos

func avanza(s Conjunto, c rune) Conjunto { // todos los sitios donde se puede estar
	var t Conjunto
	for e, esta := range s {
		if esta {
			for _, h := range flechas[Flecha{e, c}] {
				t[h] = true
			}
		}
	}
	return t
}

func acepta(texto string) bool {
	s := Conjunto{0: true}
	for _, c := range texto {
		s = avanza(s, c)
	}
	return s[2] // basta con que uno acepte
}

func determinista() int { // cada conjunto distinto será un estado
	inicio := Conjunto{0: true}
	vistos, porVer := map[Conjunto]bool{inicio: true}, []Conjunto{inicio}
	for len(porVer) > 0 {
		s := porVer[0]
		porVer = porVer[1:]
		for _, c := range "ab" {
			if t := avanza(s, c); !vistos[t] {
				vistos[t] = true
				porVer = append(porVer, t)
			}
		}
	}
	return len(vistos)
}
// @fin

func main() {
	for _, t := range []string{"aab", "aba"} {
		if acepta(t) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
	fmt.Println(determinista())
}
