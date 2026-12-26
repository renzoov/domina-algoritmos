// @mostrar
int llegaATodos(int n, int[][] cables, int origen) {
    final long NUNCA = Long.MAX_VALUE / 2;
    var tiempo = new long[n];
    Arrays.fill(tiempo, NUNCA);
    tiempo[origen] = 0;
    var faltan = new HashSet<Integer>();
    for (int v = 0; v < n; v++) faltan.add(v);
    while (!faltan.isEmpty()) {
        int u = Collections.min(faltan, Comparator.comparingLong(v -> tiempo[v])); // el que antes lo recibe
        faltan.remove(u);
        for (var c : cables)
            if (c[0] == u) tiempo[c[1]] = Math.min(tiempo[c[1]], tiempo[u] + c[2]);
    }
    long peor = Arrays.stream(tiempo).max().orElse(0);
    return peor >= NUNCA ? -1 : (int) peor; // a alguno no le llega
}
// @fin

void main() {
    IO.println(llegaATodos(4, new int[][]{{0, 1, 1}, {0, 2, 4}, {1, 2, 2}, {1, 3, 6}, {2, 3, 1}}, 0));
}
