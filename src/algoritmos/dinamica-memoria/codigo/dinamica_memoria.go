package main

import "fmt"

// @mostrar
func fib(n int) int {
	apuntado := map[int]int{}
	var calcula func(k int) int
	calcula = func(k int) int {
		if k < 2 {
			return k
		}
		if r, ok := apuntado[k]; ok {
			return r // ya estaba: se lee
		}
		apuntado[k] = calcula(k-1) + calcula(k-2) // la primera vez
		return apuntado[k]
	}
	return calcula(n)
}
// @fin

func main() {
	fmt.Println(fib(6))
	fmt.Println(fib(50))
}
