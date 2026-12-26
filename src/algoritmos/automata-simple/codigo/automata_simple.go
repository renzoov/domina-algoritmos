package main

import "fmt"

// @mostrar
type Estado int

const (
	inicio Estado = iota
	signo
	numero
	mal
)

func sigue(e Estado, c rune) Estado { // una letra, una flecha
	switch {
	case c >= '0' && c <= '9':
		return numero
	case e == inicio && (c == '+' || c == '-'):
		return signo
	}
	return mal // no hay flecha: rechazado
}

func acepta(texto string) bool {
	estado := inicio
	for _, c := range texto {
		if estado = sigue(estado, c); estado == mal {
			return false
		}
	}
	return estado == numero // ¿acaba en un estado final?
}
// @fin

func main() {
	for _, t := range []string{"-42", "4-2", "-"} {
		if acepta(t) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
