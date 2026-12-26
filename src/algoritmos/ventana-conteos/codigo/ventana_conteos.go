package main

import "fmt"

// @mostrar
func trozoCon(t, letras string) string {
	debe := map[byte]int{} // cuántas faltan; negativo: sobran
	for i := range len(letras) {
		debe[letras[i]]++
	}
	faltan, izq, mejor := len(letras), 0, ""
	for der := range len(t) {
		if debe[t[der]] > 0 {
			faltan-- // esta hacía falta
		}
		debe[t[der]]--
		for faltan == 0 { // están todas
			if mejor == "" || der-izq+1 < len(mejor) {
				mejor = t[izq : der+1]
			}
			debe[t[izq]]++ // sale la de la izquierda
			if debe[t[izq]] > 0 {
				faltan++ // y vuelve a faltar
			}
			izq++
		}
	}
	return mejor
}
// @fin

func main() {
	fmt.Println(trozoCon("xaybzcab", "abc"))
}
