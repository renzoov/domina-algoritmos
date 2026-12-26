package main

import (
	"fmt"
	"unicode"
)

// @mostrar
func esPalindromo(frase string) bool {
	r := []rune(frase)
	i, j := 0, len(r)-1
	for i < j {
		switch {
		case !unicode.IsLetter(r[i]) && !unicode.IsDigit(r[i]): // un espacio o un signo: se salta
			i++
		case !unicode.IsLetter(r[j]) && !unicode.IsDigit(r[j]):
			j--
		case unicode.ToLower(r[i]) != unicode.ToLower(r[j]): // sin distinguir mayúsculas
			return false
		default: // iguales: los dos se acercan
			i, j = i+1, j-1
		}
	}
	return true
}
// @fin

func main() {
	for _, f := range []string{"Anita, lava la tina", "Casa roja"} {
		if esPalindromo(f) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
