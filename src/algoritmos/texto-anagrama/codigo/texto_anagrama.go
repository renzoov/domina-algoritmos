package main

import "fmt"

// @mostrar
func sonAnagramas(a, b string) bool {
	if len(a) != len(b) {
		return false
	}
	var veces [26]int // un contador por letra, de la a a la z
	for i := range len(a) {
		veces[a[i]-'a']++ // la primera suma
		veces[b[i]-'a']-- // la segunda resta
	}
	return veces == [26]int{} // todo compensado
}
// @fin

func main() {
	for _, p := range [][2]string{{"roma", "amor"}, {"masa", "sama"}, {"casa", "saca"}, {"casa", "cosa"}} {
		if sonAnagramas(p[0], p[1]) {
			fmt.Println("si")
		} else {
			fmt.Println("no")
		}
	}
}
