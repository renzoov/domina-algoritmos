// @mostrar
List<Integer> camino(int[][][] red, int a, int b) {
    var dist = new int[red.length];
    var padre = new int[red.length];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[a] = 0;
    var monticulo = new PriorityQueue<int[]>(Comparator.comparingInt(x -> x[0]));
    monticulo.add(new int[] {0, a}); // {distancia, nodo}
    while (!monticulo.isEmpty()) {
        int[] x = monticulo.poll();
        int d = x[0], nodo = x[1];
        if (d > dist[nodo]) continue; // pareja vieja: ya había algo mejor
        if (nodo == b) break; // al salir, su distancia es definitiva
        for (int[] arista : red[nodo]) {
            int v = arista[0], nueva = d + arista[1];
            if (nueva < dist[v]) {
                dist[v] = nueva;
                padre[v] = nodo;
                monticulo.add(new int[] {nueva, v});
            }
        }
    }
    if (dist[b] == Integer.MAX_VALUE) return List.of();
    var pasos = new ArrayList<Integer>(List.of(b));
    while (b != a) {
        b = padre[b];
        pasos.add(b);
    }
    return pasos.reversed();
}
// @fin

void main() {
    int[][][] g = {{{1, 7}, {2, 3}}, {{0, 7}, {2, 2}, {3, 4}}, {{0, 3}, {1, 2}, {3, 8}, {4, 9}}, {{1, 4}, {2, 8}, {4, 2}, {5, 5}}, {{2, 9}, {3, 2}, {5, 1}}, {{3, 5}, {4, 1}}};
    IO.println(camino(g, 0, 5).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
