package main

import "fmt"

// @mostrar
func jarras(ca, cb, meta int) int { // ca y cb: lo que cabe en cada una
	dist := map[[2]int]int{{0, 0}: 0}
	cola := [][2]int{{0, 0}}
	for i := 0; i < len(cola); i++ {
		a, b := cola[i][0], cola[i][1]
		if a == meta || b == meta {
			return dist[cola[i]]
		}
		x, y := min(a, cb-b), min(b, ca-a) // lo que se puede pasar
		for _, s := range [][2]int{{ca, b}, {a, cb}, {0, b}, {a, 0}, {a - x, b + x}, {a + y, b - y}} {
			if _, visto := dist[s]; !visto {
				dist[s] = dist[cola[i]] + 1
				cola = append(cola, s)
			}
		}
	}
	return -1
}
// @fin

func main() {
	fmt.Println(jarras(3, 5, 4))
	fmt.Println(jarras(2, 4, 3))
}
