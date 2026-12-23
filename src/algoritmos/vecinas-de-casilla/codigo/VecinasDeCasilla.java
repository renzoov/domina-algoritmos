// @mostrar
final int[][] PASOS = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}}; // arriba, abajo, izquierda, derecha

List<Integer> vecinas(int filas, int columnas, int f, int c) {
    var r = new ArrayList<Integer>();
    for (int[] p : PASOS) {
        int x = f + p[0], y = c + p[1];
        if (x >= 0 && x < filas && y >= 0 && y < columnas) r.add(x * columnas + y); // ¿dentro?
    }
    return r;
}
// @fin

void main() {
    IO.println(vecinas(4, 5, 1, 2).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(vecinas(4, 5, 0, 0).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
