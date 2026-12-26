package main

import (
	"fmt"
	"strings"
)

// @mostrar
func diff(a, b []string) []string {
	// largo[i][j]: cuántas líneas comunes hay, en orden, desde a[i] y b[j]
	largo := make([][]int, len(a)+1)
	for i := range largo {
		largo[i] = make([]int, len(b)+1)
	}
	for i := len(a) - 1; i >= 0; i-- {
		for j := len(b) - 1; j >= 0; j-- {
			if a[i] == b[j] {
				largo[i][j] = 1 + largo[i+1][j+1]
			} else {
				largo[i][j] = max(largo[i+1][j], largo[i][j+1])
			}
		}
	}
	i, j, sale := 0, 0, []string{}
	for i < len(a) || j < len(b) {
		switch {
		case i < len(a) && j < len(b) && a[i] == b[j]:
			sale = append(sale, "= "+a[i])
			i++
			j++
		case j == len(b) || i < len(a) && largo[i+1][j] >= largo[i][j+1]:
			sale = append(sale, "- "+a[i]) // quitarla no pierde nada común
			i++
		default:
			sale = append(sale, "+ "+b[j])
			j++
		}
	}
	return sale
}
// @fin

func main() {
	fmt.Println(strings.Join(diff(strings.Fields("pan leche huevos cafe"), strings.Fields("pan huevos te cafe")), "\n"))
}
