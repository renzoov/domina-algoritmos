package main

import "fmt"

// @mostrar
func turnos(tareas string, descanso int) int {
	veces := map[rune]int{}
	mas, empatadas := 0, 0
	for _, t := range tareas {
		veces[t]++
		mas = max(mas, veces[t])
	}
	for _, v := range veces {
		if v == mas {
			empatadas++ // cuántas se repiten tanto como la que más
		}
	}
	marco := (mas-1)*(descanso+1) + empatadas // bloques enteros, y el último
	return max(marco, len(tareas))            // si sobran tareas, no hay pausas
}
// @fin

func main() {
	fmt.Println(turnos("AAABBC", 2), turnos("AAABBBCDE", 2))
}
