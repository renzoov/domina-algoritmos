package main

import (
	"fmt"
	"strings"
)

// @mostrar
func casas(monedas []int) []int {
	mejor := make([]int, len(monedas)) // mejor[i]: usando solo las casas 0 a i
	for i, hay := range monedas {
		sinElla, conElla := 0, hay
		if i > 0 {
			sinElla = mejor[i-1]
		}
		if i > 1 {
			conElla += mejor[i-2]
		}
		mejor[i] = max(sinElla, conElla)
	}
	return mejor
}
// @fin

func main() {
	xs := []int{6, 7, 1, 3, 8, 2, 4}
	fmt.Println(strings.Trim(fmt.Sprint(casas(xs)), "[]"))
}
