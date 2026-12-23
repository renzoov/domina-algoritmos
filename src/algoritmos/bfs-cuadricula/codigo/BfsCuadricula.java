// @mostrar
int pasos(String[] mapa) {
    int filas = mapa.length, columnas = mapa[0].length();
    var dist = new int[filas][columnas];
    for (int[] fila : dist) Arrays.fill(fila, -1); // -1: sin visitar
    dist[0][0] = 0;
    var cola = new ArrayDeque<int[]>();
    cola.add(new int[] {0, 0});
    while (!cola.isEmpty()) {
        int[] p = cola.poll();
        int f = p[0], c = p[1];
        for (int[] v : new int[][] {{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}}) {
            int x = v[0], y = v[1];
            boolean dentro = x >= 0 && x < filas && y >= 0 && y < columnas;
            if (dentro && mapa[x].charAt(y) != '#' && dist[x][y] == -1) {
                dist[x][y] = dist[f][c] + 1;
                cola.add(v);
            }
        }
    }
    return dist[filas - 1][columnas - 1];
}
// @fin

void main() {
    var m = new String[]{"..#...", ".#..#.", "...#..", ".#.#..", "...#.."};
    IO.println(pasos(m));
}
