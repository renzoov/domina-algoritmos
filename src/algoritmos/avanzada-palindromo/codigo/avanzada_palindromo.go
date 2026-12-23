package main

import "fmt"

// @mostrar
func palindromo(s string) int {
	n := len(s)
	d := make([][]int, n) // d[i][j]: el mejor entre i y j
	for i := n - 1; i >= 0; i-- { // de abajo arriba: lo de dentro ya está
		d[i] = make([]int, n)
		d[i][i] = 1
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				d[i][j] = 2 // los dos extremos sirven
				if i+1 < j {
					d[i][j] += d[i+1][j-1]
				}
			} else {
				d[i][j] = max(d[i+1][j], d[i][j-1]) // sobra uno
			}
		}
	}
	return d[0][n-1]
}
// @fin

func main() {
	fmt.Println(palindromo("CARACOL"))
}
