package main

import (
	"container/heap"
	"fmt"
	"sort"
)

// @mostrar
type Menores struct{ sort.IntSlice } // Len, Less y Swap ya hechos

func (m *Menores) Push(x any) { m.IntSlice = append(m.IntSlice, x.(int)) }
func (m *Menores) Pop() any {
	n := len(m.IntSlice) - 1
	x := m.IntSlice[n]
	m.IntSlice = m.IntSlice[:n]
	return x
}

type Mayores struct{ Menores }

func (m Mayores) Less(i, j int) bool { return m.IntSlice[i] > m.IntSlice[j] }
// @fin

func main() {
	a := &Menores{[]int{5, 2, 8, 1}}
	heap.Init(a)
	fmt.Println(heap.Pop(a))
	fmt.Println(heap.Pop(a))
	b := &Mayores{Menores{[]int{5, 2, 8, 1}}}
	heap.Init(b)
	fmt.Println(heap.Pop(b))
}
