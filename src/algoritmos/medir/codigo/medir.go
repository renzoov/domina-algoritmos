package main

import (
	"fmt"
	"time"
)

// @mostrar
func medir(tarea func(), veces int) time.Duration {
	mejor := time.Hour
	for i := 0; i < veces; i++ {
		inicio := time.Now()
		tarea()
		mejor = min(mejor, time.Since(inicio))
	}
	return mejor
}
// @fin

func main() {
	total := 0
	tiempo := medir(func() {
		for i := 0; i < 100_000; i++ {
			total += i
		}
	}, 5)
	if tiempo >= 0 && tiempo < 10*time.Second {
		fmt.Println("medido")
	}
}
