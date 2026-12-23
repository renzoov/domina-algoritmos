// @mostrar
int[] distancias(int[][][] red, int inicio) {
    int n = red.length;
    var dist = new int[n];
    var cerrado = new boolean[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[inicio] = 0;
    while (true) {
        int nodo = -1; // el más cercano sin cerrar
        for (int x = 0; x < n; x++) {
            if (!cerrado[x] && (nodo < 0 || dist[x] < dist[nodo])) nodo = x;
        }
        if (nodo < 0 || dist[nodo] == Integer.MAX_VALUE) return dist; // no queda a dónde ir
        cerrado[nodo] = true; // su distancia ya es definitiva
        for (int[] a : red[nodo]) { // a[0] es el vecino y a[1], el peso
            dist[a[0]] = Math.min(dist[a[0]], dist[nodo] + a[1]); // ¿mejora por aquí?
        }
    }
}
// @fin

void main() {
    int[][][] g = {{{1, 7}, {2, 3}}, {{0, 7}, {2, 2}, {3, 4}}, {{0, 3}, {1, 2}, {3, 8}, {4, 9}}, {{1, 4}, {2, 8}, {4, 2}, {5, 5}}, {{2, 9}, {3, 2}, {5, 1}}, {{3, 5}, {4, 1}}};
    IO.println(Arrays.stream(distancias(g, 0)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
