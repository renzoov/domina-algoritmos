package main

import (
	"cmp"
	"fmt"
	"maps"
	"math"
	"slices"
	"strings"
)

// @mostrar
func construye(paginas []string) map[string]map[int]int { // de cada palabra, en qué páginas y cuántas veces
	indice := map[string]map[int]int{}
	for p, texto := range paginas {
		for _, palabra := range strings.Fields(texto) {
			if indice[palabra] == nil {
				indice[palabra] = map[int]int{}
			}
			indice[palabra][p]++
		}
	}
	return indice
}

func busca(indice map[string]map[int]int, cuantas int, consulta string) []int {
	puntos := map[int]float64{}
	for _, palabra := range strings.Fields(consulta) {
		donde := indice[palabra]
		for p, veces := range donde { // las palabras raras valen más
			puntos[p] += float64(veces) * math.Log(float64(cuantas)/float64(len(donde)))
		}
	}
	return slices.SortedFunc(maps.Keys(puntos), func(a, b int) int {
		return cmp.Or(cmp.Compare(puntos[b], puntos[a]), a-b)
	})
}
// @fin

func main() {
	paginas := []string{"el gato duerme y el gato come", "el gato y el perro", "un gato negro", "el perro come"}
	fmt.Println(strings.Trim(fmt.Sprint(busca(construye(paginas), len(paginas), "gato negro")), "[]"))
}
