package main

import (
	"fmt"
	"strings"
)

// @mostrar
func grupos(cosas []string) []string {
	todos := []string{"nada"} // el grupo 0
	for g := 1; g < 1<<len(cosas); g++ { // hasta 2^n - 1
		var dentro []string
		for k, cosa := range cosas {
			if g>>k&1 == 1 {
				dentro = append(dentro, cosa)
			}
		}
		todos = append(todos, strings.Join(dentro, "+"))
	}
	return todos
}
// @fin

func main() {
	xs := []string{"pan", "uva", "sal"}
	fmt.Println(strings.Join(grupos(xs), " "))
}
