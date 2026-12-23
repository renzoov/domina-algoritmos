// @mostrar
int[] distancias(int[][] red, int[] origenes) {
    var dist = new int[red.length];
    Arrays.fill(dist, -1);
    var cola = new ArrayDeque<Integer>();
    for (int o : origenes) { // todos a distancia 0 y a la cola
        dist[o] = 0;
        cola.add(o);
    }
    while (!cola.isEmpty()) {
        int nodo = cola.poll();
        for (int v : red[nodo]) {
            if (dist[v] == -1) {
                dist[v] = dist[nodo] + 1;
                cola.add(v);
            }
        }
    }
    return dist;
}
// @fin

void main() {
    int[][] g = {{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}};
    var o = new int[]{5, 6};
    IO.println(Arrays.stream(distancias(g, o)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
