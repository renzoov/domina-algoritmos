// @mostrar
int pasos(String[] mapa) {
    int filas = mapa.length, columnas = mapa[0].length();
    var dados = new int[filas][columnas]; // pasos dados hasta cada casilla
    for (int[] fila : dados) Arrays.fill(fila, Integer.MAX_VALUE);
    dados[0][0] = 0;
    var monticulo = new PriorityQueue<int[]>(Comparator.comparingInt(x -> x[0]));
    monticulo.add(new int[] {filas + columnas - 2, 0, 0}); // {dados + pista, fila, columna}
    while (!monticulo.isEmpty()) {
        int[] p = monticulo.poll();
        int f = p[1], c = p[2], d = dados[f][c];
        if (f == filas - 1 && c == columnas - 1) return d;
        if (p[0] > d + filas - 1 - f + columnas - 1 - c) continue; // pareja vieja
        for (int[] v : new int[][] {{f - 1, c}, {f + 1, c}, {f, c - 1}, {f, c + 1}}) {
            int x = v[0], y = v[1];
            if (x < 0 || x >= filas || y < 0 || y >= columnas || mapa[x].charAt(y) == '#') continue;
            if (d + 1 >= dados[x][y]) continue;
            dados[x][y] = d + 1;
            int pista = (filas - 1 - x) + (columnas - 1 - y); // lo que faltaría sin muros
            monticulo.add(new int[] {d + 1 + pista, x, y});
        }
    }
    return -1;
}
// @fin

void main() {
    var m = new String[]{"..#...", ".#..#.", "...#..", ".#.#..", "...#.."};
    IO.println(pasos(m));
}
