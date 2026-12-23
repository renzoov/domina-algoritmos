// @mostrar
List<Integer> camino(int[][] red, int a, int b) {
    var padre = new int[red.length]; // quién descubrió a cada uno
    Arrays.fill(padre, -1);
    padre[a] = a;
    var cola = new ArrayDeque<Integer>(List.of(a));
    while (!cola.isEmpty() && padre[b] == -1) {
        int nodo = cola.poll();
        for (int v : red[nodo]) {
            if (padre[v] == -1) {
                padre[v] = nodo;
                cola.add(v);
            }
        }
    }
    if (padre[b] == -1) return List.of(); // no se puede llegar
    var pasos = new ArrayList<Integer>(List.of(b));
    while (b != a) { // del final al principio
        b = padre[b];
        pasos.add(b);
    }
    return pasos.reversed();
}
// @fin

void main() {
    int[][] g = {{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}};
    IO.println(camino(g, 0, 5).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(camino(g, 5, 6).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
