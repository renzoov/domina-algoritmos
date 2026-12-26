package main

import "fmt"

// @mostrar
func moldes(p string) (sale []string) { // masa → *asa, m*sa, ma*a, mas*
	for i := range p {
		sale = append(sale, p[:i]+"*"+p[i+1:])
	}
	return
}

func escalera(desde, hasta string, palabras []string) int {
	grupos := map[string][]string{}
	for _, p := range palabras {
		for _, m := range moldes(p) {
			grupos[m] = append(grupos[m], p)
		}
	}
	cola, largo := []string{desde}, map[string]int{desde: 1} // las vistas, con su lugar en la escalera
	for len(cola) > 0 {
		p := cola[0]
		cola = cola[1:]
		if p == hasta {
			return largo[p]
		}
		for _, m := range moldes(p) {
			for _, otra := range grupos[m] {
				if largo[otra] == 0 {
					largo[otra] = largo[p] + 1
					cola = append(cola, otra)
				}
			}
			delete(grupos, m) // cada molde se usa una sola vez
		}
	}
	return 0
}
// @fin

func main() {
	fmt.Println(escalera("masa", "peso", []string{"casa", "cosa", "mesa", "pesa", "coso", "peso"}))
}
