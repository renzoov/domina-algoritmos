// @mostrar
List<Integer> bfs(int[][] red, int inicio) {
    var vistos = new boolean[red.length];
    var cola = new ArrayDeque<Integer>();
    var orden = new ArrayList<Integer>();
    vistos[inicio] = true;
    cola.add(inicio);
    while (!cola.isEmpty()) {
        int nodo = cola.poll(); // el que más lleva esperando
        orden.add(nodo);
        for (int v : red[nodo]) {
            if (!vistos[v]) {
                vistos[v] = true; // se marca al entrar, no al salir
                cola.add(v);
            }
        }
    }
    return orden;
}
// @fin

void main() {
    int[][] g = {{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}};
    IO.println(bfs(g, 0).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
