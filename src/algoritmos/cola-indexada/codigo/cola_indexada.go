package main

import "fmt"

// @mostrar
type ColaIndexada struct {
	m   []int // montículo de tareas
	pos []int // dónde está cada una
	pri []int
}

// Tareas de la 0 a la n - 1
func nuevoColaIndexada(n int) *ColaIndexada {
	q := &ColaIndexada{pos: make([]int, n), pri: make([]int, n)}
	for t := range q.pos {
		q.pos[t] = -1
	}
	return q
}

// Añade, o cambia si ya estaba
func (q *ColaIndexada) pon(t, p int) {
	q.pri[t] = p
	if q.pos[t] == -1 {
		q.pos[t] = len(q.m)
		q.m = append(q.m, t)
	}
	q.sube(q.pos[t]) // solo una de las dos hará algo
	q.baja(q.pos[t])
}

func (q *ColaIndexada) saca() int {
	t := q.m[0]
	q.cambia(0, len(q.m)-1)
	q.m = q.m[:len(q.m)-1]
	q.pos[t] = -1
	q.baja(0)
	return t
}

// El único sitio que toca pos
func (q *ColaIndexada) cambia(i, j int) {
	q.m[i], q.m[j] = q.m[j], q.m[i]
	q.pos[q.m[i]], q.pos[q.m[j]] = i, j
}

func (q *ColaIndexada) menor(i, j int) bool { return q.pri[q.m[i]] < q.pri[q.m[j]] }

func (q *ColaIndexada) sube(i int) {
	for ; i > 0 && q.menor(i, (i-1)/2); i = (i - 1) / 2 {
		q.cambia(i, (i-1)/2)
	}
}

func (q *ColaIndexada) baja(i int) {
	for h := 2*i + 1; h < len(q.m); h = 2*i + 1 {
		if h+1 < len(q.m) && q.menor(h+1, h) {
			h++
		}
		if !q.menor(h, i) {
			return
		}
		q.cambia(i, h)
		i = h
	}
}
// @fin

func main() {
	q := nuevoColaIndexada(3)
	q.pon(0, 50)
	q.pon(1, 20)
	q.pon(2, 30)
	q.pon(0, 10)
	fmt.Println(q.saca())
	fmt.Println(q.saca())
	fmt.Println(q.saca())
}
