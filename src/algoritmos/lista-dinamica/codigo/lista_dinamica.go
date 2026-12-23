package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

// @mostrar
type ListaDinamica struct {
	datos    []int
	cantidad int
}

func NuevaLista() *ListaDinamica {
	return &ListaDinamica{datos: make([]int, 1)}
}

func (l *ListaDinamica) Agregar(valor int) {
	if l.cantidad == len(l.datos) {
		l.mudar(len(l.datos) * 2)
	}
	l.datos[l.cantidad] = valor
	l.cantidad++
}

func (l *ListaDinamica) Quitar() int {
	if l.cantidad == 0 {
		panic("la lista está vacía")
	}
	l.cantidad--
	valor := l.datos[l.cantidad]
	if l.cantidad > 0 && l.cantidad == len(l.datos)/4 {
		l.mudar(len(l.datos) / 2)
	}
	return valor
}

func (l *ListaDinamica) mudar(capacidad int) {
	nuevos := make([]int, capacidad)
	for i := 0; i < l.cantidad; i++ {
		nuevos[i] = l.datos[i]
	}
	l.datos = nuevos
}
// @fin

// Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
func main() {
	entrada := bufio.NewScanner(os.Stdin)
	for entrada.Scan() {
		lista := NuevaLista()
		for _, campo := range strings.Fields(entrada.Text()) {
			if campo == "-" {
				lista.Quitar()
			} else {
				n, _ := strconv.Atoi(campo)
				lista.Agregar(n)
			}
		}
		texto := fmt.Sprintf("%d/%d: %s", lista.cantidad, len(lista.datos), strings.Trim(fmt.Sprint(lista.datos[:lista.cantidad]), "[]"))
		fmt.Println(strings.TrimSpace(texto))
	}
}
