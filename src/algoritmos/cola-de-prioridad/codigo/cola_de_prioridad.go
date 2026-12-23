package main

import (
	"container/heap"
	"fmt"
)

// @mostrar
type Tarea struct {
	nombre          string
	urgencia, turno int
}

type tareas []Tarea

func (t tareas) Len() int      { return len(t) }
func (t tareas) Swap(i, j int) { t[i], t[j] = t[j], t[i] }
func (t tareas) Less(i, j int) bool {
	if t[i].urgencia != t[j].urgencia {
		return t[i].urgencia < t[j].urgencia
	}
	return t[i].turno < t[j].turno // empate: la que llegó primero
}
func (t *tareas) Push(x any) { *t = append(*t, x.(Tarea)) }
func (t *tareas) Pop() any {
	n := len(*t) - 1
	x := (*t)[n]
	*t = (*t)[:n]
	return x
}

type ColaDePrioridad struct {
	datos tareas
	turno int
}

func nuevoColaDePrioridad() *ColaDePrioridad { return &ColaDePrioridad{} }

func (c *ColaDePrioridad) meter(tarea string, urgencia int) {
	heap.Push(&c.datos, Tarea{tarea, urgencia, c.turno})
	c.turno++
}

func (c *ColaDePrioridad) sacar() string {
	return heap.Pop(&c.datos).(Tarea).nombre
}
// @fin

func main() {
	c := nuevoColaDePrioridad()
	c.meter("correo", 3)
	c.meter("fuego", 1)
	c.meter("foto", 3)
	fmt.Println(c.sacar())
	fmt.Println(c.sacar())
	fmt.Println(c.sacar())
}
