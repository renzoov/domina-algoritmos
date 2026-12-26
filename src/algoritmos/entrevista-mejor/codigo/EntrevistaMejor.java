// @mostrar
int seguidos(List<Integer> xs) {
    var hay = new HashSet<>(xs); // mirar si está: O(1)
    int mejor = 0;
    for (int x : hay) {
        if (hay.contains(x - 1)) continue; // no es un comienzo: ya se contará desde antes
        int largo = 1;
        while (hay.contains(x + largo)) largo++;
        mejor = Math.max(mejor, largo);
    }
    return mejor;
}
// @fin

void main() {
    IO.println(seguidos(List.of(8, 3, 20, 5, 4, 6)));
}
