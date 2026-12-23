package main

import (
	"fmt"
	"slices"
	"strings"
)

func main() {
	// @mostrar
	texto := "sol,mar,luz"
	largo := len(texto)                            // 11 bytes
	tramo := texto[4:7]                            // mar
	donde := strings.Index(texto, "mar")           // 4; -1 si no está
	grande := strings.ToUpper(texto)               // SOL,MAR,LUZ
	nuevo := strings.ReplaceAll(texto, "mar", "rio") // sol,rio,luz
	partes := strings.Split(texto, ",")            // sol / mar / luz
	slices.Reverse(partes)
	unido := strings.Join(partes, "-")             // luz-mar-sol
	// @fin
	fmt.Println(largo)
	fmt.Println(tramo)
	fmt.Println(donde)
	fmt.Println(grande)
	fmt.Println(nuevo)
	fmt.Println(unido)
}
