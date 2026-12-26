package main

import (
	"fmt"
	"slices"
)

// @mostrar
func salas(reuniones [][2]int) int {
	var empiezan, acaban []int
	for _, r := range reuniones {
		empiezan, acaban = append(empiezan, r[0]), append(acaban, r[1])
	}
	slices.Sort(empiezan)
	slices.Sort(acaban) // cada lista por su lado
	hacenFalta, libre := 0, 0
	for _, hora := range empiezan {
		if hora >= acaban[libre] {
			libre++ // una ya ha acabado: se usa su sala
		} else {
			hacenFalta++ // todas ocupadas: una más
		}
	}
	return hacenFalta
}
// @fin

func main() {
	fmt.Println(salas([][2]int{{9, 12}, {9, 10}, {10, 11}, {11, 13}, {11, 12}}))
}
