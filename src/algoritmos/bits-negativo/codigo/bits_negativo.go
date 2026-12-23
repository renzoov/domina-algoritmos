package main

import "fmt"

// @mostrar
func enBits(x int) string { // en 8 bits
	return fmt.Sprintf("%08b", uint8(x)) // uint8 se queda con los 8 últimos
}

func conSigno(b int) int { // de 0 a 255 → de -128 a 127
	return int(int8(b)) // int8 es el byte con signo
}
// @fin

func main() {
	fmt.Println(enBits(-5))
	fmt.Println(conSigno(251))
}
