package main

import "fmt"

// @mostrar
type Tiempos struct {
	entra, sale []int
	reloj       int
}

func nuevoTiempos(red [][]int) *Tiempos {
	t := &Tiempos{entra: make([]int, len(red)), sale: make([]int, len(red))}
	t.baja(red, 0)
	return t
}

func (t *Tiempos) baja(red [][]int, nodo int) {
	t.reloj++
	t.entra[nodo] = t.reloj // al llegar
	for _, v := range red[nodo] {
		if t.entra[v] == 0 {
			t.baja(red, v)
		}
	}
	t.reloj++
	t.sale[nodo] = t.reloj // al irse
}

// ¿b cuelga de a?
func (t *Tiempos) dentro(a, b int) bool {
	return t.entra[a] < t.entra[b] && t.sale[b] < t.sale[a]
}
// @fin

func main() {
	g := [][]int{{1, 2}, {3, 4}, {5}, {}, {}, {}}
	t := nuevoTiempos(g)
	if t.dentro(1, 4) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if t.dentro(2, 4) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
	if t.dentro(0, 5) {
		fmt.Println("si")
	} else {
		fmt.Println("no")
	}
}
