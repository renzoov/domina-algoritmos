// @mostrar
List<Integer> vuelta(int[][] red) {
    var ruta = new ArrayList<Integer>(List.of(0));
    return sigue(red, ruta) ? ruta : List.of();
}

boolean sigue(int[][] red, List<Integer> ruta) {
    int x = ruta.getLast();
    if (ruta.size() == red.length) { // ¿se puede volver al principio?
        return Arrays.stream(red[x]).anyMatch(v -> v == 0);
    }
    for (int v : red[x]) {
        if (ruta.contains(v)) continue;
        ruta.add(v); // se prueba
        if (sigue(red, ruta)) return true;
        ruta.removeLast(); // no era por ahí: se deshace
    }
    return false;
}
// @fin

void main() {
    int[][] g = {{1, 2}, {0, 2, 3}, {0, 1, 3, 4}, {1, 2, 4, 5}, {2, 3, 5}, {3, 4}};
    IO.println(vuelta(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
