package main

import (
	"cmp"
	"fmt"
	"slices"
	"sort"
	"strings"
)

// @mostrar
func arregloDeSufijos(t string) []int {
	s := make([]int, len(t))
	for i := range s {
		s[i] = i
	}
	slices.SortFunc(s, func(a, b int) int { return cmp.Compare(t[a:], t[b:]) }) // posiciones, por su sufijo
	return s
}

func buscar(t string, sufijos []int, patron string) []int {
	trozo := func(k int) string {
		i := sufijos[k]
		return t[i:min(len(t), i+len(patron))]
	}
	// sort.Search es una búsqueda binaria: el primero que lo cumple
	desde := sort.Search(len(sufijos), func(k int) bool { return trozo(k) >= patron })
	hasta := sort.Search(len(sufijos), func(k int) bool { return trozo(k) > patron })
	donde := slices.Clone(sufijos[desde:hasta]) // los que empiezan por el patrón están juntos
	slices.Sort(donde)
	return donde
}
// @fin

func main() {
	t := "banana"
	s := arregloDeSufijos(t)
	fmt.Println(strings.Trim(fmt.Sprint(s), "[]"))
	fmt.Println(strings.Trim(fmt.Sprint(buscar(t, s, "ana")), "[]"))
}
