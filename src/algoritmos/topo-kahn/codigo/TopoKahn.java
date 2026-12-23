// @mostrar
List<Integer> orden(int[][] red) {
    var faltan = new int[red.length]; // flechas que le llegan a cada uno
    for (int[] vecinos : red) for (int v : vecinos) faltan[v]++;
    var cola = new ArrayDeque<Integer>();
    for (int n = 0; n < red.length; n++) if (faltan[n] == 0) cola.add(n);
    var hechos = new ArrayList<Integer>();
    while (!cola.isEmpty()) {
        int nodo = cola.poll();
        hechos.add(nodo);
        for (int v : red[nodo]) {
            faltan[v]--; // una espera menos
            if (faltan[v] == 0) cola.add(v);
        }
    }
    return hechos.size() == red.length ? hechos : List.of(); // vacío: hay un ciclo
}
// @fin

void main() {
    int[][] g = {{2}, {2, 3}, {4}, {4}, {5}, {}};
    IO.println(orden(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
