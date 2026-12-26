package main

import "fmt"

// @mostrar
func unaVez(xs []int, meta int) int {
	d := make([]int, meta+1)
	d[0] = 1
	for _, x := range xs {
		for s := meta; s >= x; s-- { // de mayor a menor: cada x se usa una vez
			d[s] += d[s-x]
		}
	}
	return d[meta]
}

func sinLimite(xs []int, meta int) int {
	d := make([]int, meta+1)
	d[0] = 1
	for _, x := range xs {
		for s := x; s <= meta; s++ { // de menor a mayor: x se puede repetir
			d[s] += d[s-x]
		}
	}
	return d[meta]
}

func conOrden(xs []int, meta int) int {
	d := make([]int, meta+1)
	d[0] = 1
	for s := 1; s <= meta; s++ { // las sumas, por fuera
		for _, x := range xs {
			if x <= s {
				d[s] += d[s-x] // cualquiera puede ser el último
			}
		}
	}
	return d[meta]
}
// @fin

func main() {
	xs := []int{1, 2, 3}
	fmt.Println(unaVez(xs, 4), sinLimite(xs, 4), conOrden(xs, 4))
}
