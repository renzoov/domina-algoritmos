package main

import (
	"fmt"
	"strings"
)

func main() {
	// @mostrar
	texto := "año👍"
	largo := len(texto)     // 8: cuenta bytes
	puntos := []rune(texto) // una runa es un punto de código
	datos := []byte(texto)
	// @fin
	_ = largo
	fmt.Println(len(puntos), len(datos))
	fmt.Println(strings.Trim(fmt.Sprint(puntos), "[]"))
}
