package main

import "fmt"

// @mostrar
func sinRepetir(t string) string {
	ultima := map[byte]int{} // dónde salió cada letra por última vez
	izq, desde, largo := 0, 0, 0
	for der := range len(t) {
		if antes, esta := ultima[t[der]]; esta && antes >= izq {
			izq = antes + 1 // ya está dentro: de un salto, justo detrás
		}
		ultima[t[der]] = der
		if der-izq+1 > largo {
			desde, largo = izq, der-izq+1
		}
	}
	return t[desde : desde+largo]
}
// @fin

func main() {
	fmt.Println(sinRepetir("casablanca"))
}
