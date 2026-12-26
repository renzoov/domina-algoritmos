package main

import (
	"fmt"
	"math/rand/v2"
)

// @mostrar
type Bolsa struct {
	xs    []int       // los elementos, sin huecos
	donde map[int]int // elemento -> su posición en xs
}

func (b *Bolsa) Meter(x int) bool {
	if _, esta := b.donde[x]; esta {
		return false
	}
	b.donde[x] = len(b.xs)
	b.xs = append(b.xs, x)
	return true
}

func (b *Bolsa) Sacar(x int) bool {
	i, esta := b.donde[x]
	if !esta {
		return false
	}
	fin := len(b.xs) - 1
	ultimo := b.xs[fin]
	b.xs[i], b.donde[ultimo] = ultimo, i // el último tapa el hueco
	b.xs = b.xs[:fin]                    // quitar el último es barato
	delete(b.donde, x)
	return true
}

func (b *Bolsa) AlAzar() int { return b.xs[rand.IntN(len(b.xs))] }
// @fin

func main() {
	di := map[bool]string{true: "si", false: "no"}
	b := &Bolsa{donde: map[int]int{}}
	fmt.Println(di[b.Meter(5)], di[b.Meter(7)], di[b.Meter(5)])
	fmt.Println(di[b.Sacar(5)], b.AlAzar())
}
