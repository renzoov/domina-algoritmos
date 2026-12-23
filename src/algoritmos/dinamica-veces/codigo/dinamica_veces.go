package main

import (
	"fmt"
	"strings"
)

// @mostrar
func veces(n int) []int {
	cuenta := make([]int, n+1)
	var fib func(k int) int
	fib = func(k int) int { // fib tal como se define, sin memoria
		cuenta[k]++
		if k < 2 {
			return k
		}
		return fib(k-1) + fib(k-2)
	}
	fib(n)
	return cuenta
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(veces(6)), "[]"))
}
