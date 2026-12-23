package main

import "fmt"

// @mostrar
type Editor struct {
	texto                  string
	anteriores, siguientes []string
}

func (e *Editor) Escribir(algo string) {
	e.anteriores = append(e.anteriores, e.texto)
	e.siguientes = nil
	e.texto += algo
}

func (e *Editor) Deshacer() {
	if n := len(e.anteriores); n > 0 {
		e.siguientes = append(e.siguientes, e.texto)
		e.texto = e.anteriores[n-1]
		e.anteriores = e.anteriores[:n-1]
	}
}

func (e *Editor) Rehacer() {
	if n := len(e.siguientes); n > 0 {
		e.anteriores = append(e.anteriores, e.texto)
		e.texto = e.siguientes[n-1]
		e.siguientes = e.siguientes[:n-1]
	}
}
// @fin

func main() {
	var editor Editor
	editor.Escribir("sol")
	editor.Escribir(" y mar")
	editor.Deshacer()
	fmt.Println(editor.texto)
	editor.Rehacer()
	fmt.Println(editor.texto)
	editor.Deshacer()
	editor.Escribir(" y luz")
	editor.Rehacer()
	fmt.Println(editor.texto)
}
