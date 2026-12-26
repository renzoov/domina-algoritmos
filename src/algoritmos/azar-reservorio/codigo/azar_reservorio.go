package main

import (
	"fmt"
	"strings"
)

// @mostrar
func muestra(flujo <-chan int, k int) []int {
	elegidos := []int{}
	semilla, vistos := 2026, 0 // vistos: los que han pasado antes que x
	for x := range flujo {
		if vistos < k {
			elegidos = append(elegidos, x) // los primeros k entran
		} else {
			semilla = semilla * 48271 % 2147483647
			if j := semilla % (vistos + 1); j < k { // un puesto entre todos los vistos
				elegidos[j] = x // le ha tocado un sitio
			}
		}
		vistos++
	}
	return elegidos
}
// @fin

func main() {
	flujo := make(chan int)
	go func() {
		for i := 1; i <= 100; i++ {
			flujo <- i
		}
		close(flujo)
	}()
	fmt.Println(strings.Trim(fmt.Sprint(muestra(flujo, 3)), "[]"))
}
