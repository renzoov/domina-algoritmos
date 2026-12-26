package main

import "fmt"

// @mostrar
const ventana, minimo = 32, 3

type Pieza struct {
	atras, largo int // si atras es 0, es una letra
	letra        byte
}

func comprime(t string) []Pieza {
	var piezas []Pieza
	for i := 0; i < len(t); {
		mejor, atras := 0, 0
		for j := max(0, i-ventana); j < i; j++ { // cada comienzo ya leído
			k := 0
			for i+k < len(t) && t[j+k] == t[i+k] {
				k++
			}
			if k > mejor {
				mejor, atras = k, i-j
			}
		}
		if mejor >= minimo {
			piezas = append(piezas, Pieza{atras: atras, largo: mejor}) // vuelve «atras» y copia «mejor»
			i += mejor
		} else {
			piezas = append(piezas, Pieza{letra: t[i]}) // la letra tal cual
			i++
		}
	}
	return piezas
}

func descomprime(piezas []Pieza) string {
	var sale []byte
	for _, p := range piezas {
		if p.atras == 0 {
			sale = append(sale, p.letra)
		}
		for range p.largo { // de una en una: puede pisarse
			sale = append(sale, sale[len(sale)-p.atras])
		}
	}
	return string(sale)
}
// @fin

func main() {
	c := comprime("tres tristes tigres")
	for _, p := range c {
		if p.atras == 0 {
			fmt.Printf("%c", p.letra)
		} else {
			fmt.Printf("(%d,%d)", p.atras, p.largo)
		}
	}
	fmt.Println()
	fmt.Println(descomprime(c))
}
