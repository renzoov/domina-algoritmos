// @mostrar
int seguidos(List<Integer> xs) {
    int mejor = 0;
    for (int x : xs) { // cada número puede ser el comienzo
        int largo = 1;
        while (xs.contains(x + largo)) largo++; // ¡esto recorre la lista entera!
        mejor = Math.max(mejor, largo);
    }
    return mejor;
}
// @fin

void main() {
    IO.println(seguidos(List.of(8, 3, 20, 5, 4, 6)));
}
