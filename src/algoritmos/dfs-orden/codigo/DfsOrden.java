// @mostrar
List<Integer> dfs(int[][] red, int inicio) {
    var vistos = new LinkedHashSet<Integer>(); // recuerda el orden de entrada
    baja(red, inicio, vistos);
    return List.copyOf(vistos);
}

void baja(int[][] red, int nodo, Set<Integer> vistos) {
    vistos.add(nodo);
    for (int v : red[nodo]) {
        if (!vistos.contains(v)) baja(red, v, vistos); // hasta el fondo
    }
}

List<Integer> dfsPila(int[][] red, int inicio) {
    var vistos = new LinkedHashSet<Integer>();
    var pila = new ArrayDeque<Integer>(List.of(inicio));
    while (!pila.isEmpty()) {
        int nodo = pila.pop();
        if (!vistos.add(nodo)) continue; // pudo entrar varias veces
        for (int i = red[nodo].length - 1; i >= 0; i--) { // al revés: el primero queda arriba
            if (!vistos.contains(red[nodo][i])) pila.push(red[nodo][i]);
        }
    }
    return List.copyOf(vistos);
}
// @fin

void main() {
    int[][] g = {{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}};
    IO.println(dfs(g, 0).stream().map(String::valueOf).collect(Collectors.joining(" ")));
    IO.println(dfsPila(g, 0).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
