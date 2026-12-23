package main

import "fmt"

// @mostrar
func comparar(a, b string) int {
	corto := min(len(a), len(b))
	for i := 0; i < corto; i++ {
		if a[i] != b[i] {
			if a[i] < b[i] {
				return -1
			}
			return 1
		}
	}
	if len(a) == len(b) {
		return 0
	}
	if len(a) < len(b) {
		return -1
	}
	return 1
}
// @fin

func main() {
	fmt.Println(comparar("casa", "casco"), comparar("soldado", "sol"), comparar("luz", "luz"), comparar("10", "9"))
}
