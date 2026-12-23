// @mostrar
int romper(String[] mapa) {
    int filas = mapa.length, columnas = mapa[0].length();
    var rotos = new int[filas][columnas];
    for (int[] fila : rotos) Arrays.fill(fila, Integer.MAX_VALUE);
    rotos[0][0] = 0;
    var cola = new ArrayDeque<int[]>(); // se puede meter por los dos lados
    cola.add(new int[] {0, 0});
    while (!cola.isEmpty()) {
        int[] p = cola.pollFirst();
        int f = p[0], c = p[1];
        for (int[] v : new int[][] {{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}}) {
            int x = v[0], y = v[1];
            if (x < 0 || x >= filas || y < 0 || y >= columnas) continue;
            int muro = mapa[x].charAt(y) == '#' ? 1 : 0;
            if (rotos[f][c] + muro >= rotos[x][y]) continue;
            rotos[x][y] = rotos[f][c] + muro;
            if (muro == 1) cola.addLast(v); // cuesta 1: al final
            else cola.addFirst(v); // gratis: delante de todos
        }
    }
    return rotos[filas - 1][columnas - 1];
}
// @fin

void main() {
    var m = new String[]{"..#..#", "#.#.#.", "####..", "..#.##", "#...#."};
    IO.println(romper(m));
}
