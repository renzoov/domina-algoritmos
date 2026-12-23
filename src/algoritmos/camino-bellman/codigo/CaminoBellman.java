// @mostrar
int[] distancias(int n, int[][] aristas, int inicio) {
    final int INFINITO = Integer.MAX_VALUE;
    var dist = new int[n];
    Arrays.fill(dist, INFINITO);
    dist[inicio] = 0;
    for (int ronda = 0; ronda < n; ronda++) {
        boolean cambia = false;
        for (int[] x : aristas) {
            int a = x[0], b = x[1], peso = x[2];
            if (dist[a] != INFINITO && dist[a] + peso < dist[b]) {
                dist[b] = dist[a] + peso;
                cambia = true;
            }
        }
        if (!cambia) return dist; // una ronda sin mejoras: terminado
    }
    return new int[0]; // mejora en la ronda n: hay un ciclo negativo
}
// @fin

void main() {
    int[][] a = {{1, 3, 2}, {2, 1, -3}, {0, 1, 4}, {0, 2, 5}};
    IO.println(Arrays.stream(distancias(4, a, 0)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
