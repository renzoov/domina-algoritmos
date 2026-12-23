package main

import (
	"container/heap"
	"fmt"
)

// @mostrar
type Enteros []int

func (e Enteros) Len() int           { return len(e) }
func (e Enteros) Less(i, j int) bool { return e[i] < e[j] }
func (e Enteros) Swap(i, j int)      { e[i], e[j] = e[j], e[i] }
func (e *Enteros) Push(x any)        { *e = append(*e, x.(int)) }
func (e *Enteros) Pop() any {
	n := len(*e) - 1
	x := (*e)[n]
	*e = (*e)[:n]
	return x
}

type Flujo struct {
	bajos Enteros // la mitad baja, con el signo cambiado
	altos Enteros // la mitad alta
}

func nuevoFlujo() *Flujo { return &Flujo{} }

func (f *Flujo) meter(x int) {
	heap.Push(&f.bajos, -x)
	heap.Push(&f.altos, -heap.Pop(&f.bajos).(int)) // pasa el mayor
	if len(f.altos) > len(f.bajos) {
		heap.Push(&f.bajos, -heap.Pop(&f.altos).(int)) // vuelve el menor
	}
}

func (f *Flujo) mediana() float64 {
	if len(f.bajos) > len(f.altos) {
		return float64(-f.bajos[0])
	}
	return float64(f.altos[0]-f.bajos[0]) / 2
}
// @fin

func main() {
	f := nuevoFlujo()
	f.meter(5)
	f.meter(2)
	f.meter(8)
	fmt.Println(f.mediana())
	f.meter(9)
	f.meter(1)
	fmt.Println(f.mediana())
}
