package main

import (
	"container/list"
	"fmt"
)

// @mostrar
func girar(valores []int, k int) *list.List {
	cola := list.New()
	for _, x := range valores {
		cola.PushBack(x)
	}
	for ; k > 0; k-- {
		cola.PushFront(cola.Remove(cola.Back())) // del final al principio
	}
	for ; k < 0; k++ {
		cola.PushBack(cola.Remove(cola.Front())) // del principio al final
	}
	return cola
}
// @fin

func main() {
	for _, k := range []int{2, -1} {
		cola := girar([]int{1, 2, 3, 4, 5}, k)
		for e := cola.Front(); e != nil; e = e.Next() {
			if e != cola.Front() {
				fmt.Print(" ")
			}
			fmt.Print(e.Value)
		}
		fmt.Println()
	}
}
