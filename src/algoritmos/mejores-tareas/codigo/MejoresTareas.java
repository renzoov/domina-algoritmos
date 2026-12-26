// @mostrar
int turnos(String tareas, int descanso) {
    var veces = new int[128];
    for (char t : tareas.toCharArray()) veces[t]++;
    int mas = Arrays.stream(veces).max().getAsInt();
    int empatadas = (int) Arrays.stream(veces).filter(v -> v == mas).count(); // tantas veces como la que más
    int marco = (mas - 1) * (descanso + 1) + empatadas; // bloques enteros, y el último
    return Math.max(marco, tareas.length()); // si sobran tareas, no hay pausas
}
// @fin

void main() {
    IO.println(turnos("AAABBC", 2) + " " + turnos("AAABBBCDE", 2));
}
