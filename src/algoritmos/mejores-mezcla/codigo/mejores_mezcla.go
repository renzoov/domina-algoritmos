package main

import (
	"container/heap"
	"fmt"
	"strings"
)

// @mostrar
type Cabezas [][]int // lo que queda de cada lista; manda el primero

func (c Cabezas) Len() int           { return len(c) }
func (c Cabezas) Less(i, j int) bool { return c[i][0] < c[j][0] }
func (c Cabezas) Swap(i, j int)      { c[i], c[j] = c[j], c[i] }
func (c *Cabezas) Push(x any)        { *c = append(*c, x.([]int)) }
func (c *Cabezas) Pop() any {
	u := (*c)[len(*c)-1]
	*c = (*c)[:len(*c)-1]
	return u
}

func mezclar(listas [][]int) (sale []int) {
	c := &Cabezas{}
	for _, xs := range listas {
		if len(xs) > 0 {
			heap.Push(c, xs)
		}
	}
	for c.Len() > 0 {
		sale = append(sale, (*c)[0][0]) // la menor de todas
		if (*c)[0] = (*c)[0][1:]; len((*c)[0]) > 0 {
			heap.Fix(c, 0) // la siguiente de su lista busca su sitio
		} else {
			heap.Remove(c, 0) // esa lista se ha acabado
		}
	}
	return
}
// @fin

func main() {
	fmt.Println(strings.Trim(fmt.Sprint(mezclar([][]int{{1, 4, 9}, {2, 3, 8}, {5, 6, 7}})), "[]"))
}
