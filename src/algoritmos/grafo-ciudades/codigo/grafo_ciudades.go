package main

import "fmt"

// @mostrar
func grupos(n int, cables [][2]int) int {
	jefe := make([]int, n)
	for v := range jefe {
		jefe[v] = v // cada una manda en su grupo
	}
	raiz := func(v int) int {
		for jefe[v] != v {
			jefe[v] = jefe[jefe[v]] // de paso, acorta el camino
			v = jefe[v]
		}
		return v
	}
	cuantos := n
	for _, c := range cables {
		if a, b := raiz(c[0]), raiz(c[1]); a != b {
			jefe[a] = b // une dos grupos distintos
			cuantos--
		}
	}
	return cuantos
}

func mover(n int, cables [][2]int) int {
	if len(cables) < n-1 {
		return -1
	}
	return grupos(n, cables) - 1
}
// @fin

func main() {
	cables := [][2]int{{0, 1}, {1, 2}, {0, 2}, {3, 4}}
	fmt.Println(grupos(5, cables), mover(5, cables))
}
