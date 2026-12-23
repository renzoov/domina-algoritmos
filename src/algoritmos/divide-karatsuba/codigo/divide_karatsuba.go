package main

import "fmt"

// @mostrar
func karatsuba(x, y int) int {
	if x < 10 || y < 10 {
		return x * y // una cifra: tabla de multiplicar
	}
	corte := 1
	for range len(fmt.Sprint(max(x, y))) / 2 {
		corte *= 10
	}
	a, b := x/corte, x%corte // x = a · corte + b
	c, d := y/corte, y%corte
	altas := karatsuba(a, c)
	bajas := karatsuba(b, d)
	medio := karatsuba(a+b, c+d) - altas - bajas // el tercer producto
	return altas*corte*corte + medio*corte + bajas
}
// @fin

func main() {
	fmt.Println(karatsuba(1234, 5678))
}
