// @mostrar
static final int NADA = 1_000_000_000;

int[][] prepara(int n, int[][] calles) { // una vez, con calma
    var d = new int[n][n];
    for (int[] fila : d) Arrays.fill(fila, NADA);
    for (int[] c : calles) d[c[0]][c[1]] = d[c[1]][c[0]] = c[2];
    for (int v = 0; v < n; v++) // quita los cruces, del menos al más importante
        for (int a = v + 1; a < n; a++)
            for (int b = v + 1; b < n; b++) d[a][b] = Math.min(d[a][b], d[a][v] + d[v][b]); // y deja un atajo
    return d;
}

Map<Integer, Integer> sube(int[][] d, int desde) { // siempre a cruces más importantes
    var km = new HashMap<>(Map.of(desde, 0));
    for (int v = desde; v < d.length; v++) {
        if (!km.containsKey(v)) continue;
        for (int w = v + 1; w < d.length; w++)
            if (d[v][w] < NADA) km.merge(w, km.get(v) + d[v][w], Math::min);
    }
    return km;
}
// @fin

void main() {
    var d = prepara(10, new int[][]{{0, 5, 2}, {5, 1, 3}, {1, 7, 2}, {7, 2, 4}, {2, 8, 1}, {8, 3, 3},
        {3, 6, 2}, {6, 4, 1}, {5, 6, 9}, {4, 9, 2}, {9, 0, 5}, {7, 8, 4}});
    var a = sube(d, 0);
    var b = sube(d, 3);
    IO.println(a.keySet().stream().filter(b::containsKey).mapToInt(v -> a.get(v) + b.get(v)).min().getAsInt()); // el mejor encuentro
    IO.println(a.size() + " " + b.size());
}
