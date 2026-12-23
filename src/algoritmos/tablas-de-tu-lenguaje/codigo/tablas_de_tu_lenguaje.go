package main

import "fmt"

func main() {
	// @mostrar
	edades := map[string]int{"ana": 31, "beto": 25}
	edades["caro"] = 40                // agregar o cambiar
	ana := edades["ana"]               // 31
	falta := edades["zoe"]             // 0: no está
	if _, ok := edades["beto"]; ok {   // preguntar
		delete(edades, "beto")         // quitar
	}
	cuantos := len(edades)             // 2
	suma := 0
	for _, edad := range edades {      // recorrer
		suma += edad                   // 71
	}
	// @fin
	fmt.Println(ana)
	fmt.Println(falta)
	fmt.Println(cuantos)
	fmt.Println(suma)
}
