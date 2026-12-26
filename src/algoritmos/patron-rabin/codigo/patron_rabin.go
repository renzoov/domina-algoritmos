package main

import "fmt"

// @mostrar
const base, mod = 256, 1_000_003 // mod: un primo

func buscar(texto, patron string) int {
	n, m := len(texto), len(patron)
	if m > n {
		return -1
	}
	huella, ventana, alta := 0, 0, 1 // alta: lo que vale la primera letra
	for i := 1; i < m; i++ {
		alta = alta * base % mod
	}
	for i := range m {
		huella = (huella*base + int(patron[i])) % mod
		ventana = (ventana*base + int(texto[i])) % mod
	}
	for i := 0; i+m <= n; i++ {
		if ventana == huella && texto[i:i+m] == patron { // misma huella: se comprueba
			return i
		}
		if i+m < n {
			queda := (ventana + mod - int(texto[i])*alta%mod) % mod // sale una letra…
			ventana = (queda*base + int(texto[i+m])) % mod          // …y entra otra
		}
	}
	return -1
}
// @fin

func main() {
	fmt.Println(buscar("3141592653", "265"))
}
