// @mostrar
List<Integer> caminos(int[][] cabe, int inicio, int fin) {
    var resto = Arrays.stream(cabe).map(int[]::clone).toArray(int[][]::new);
    var pasan = new ArrayList<Integer>();
    while (true) {
        var viene = new int[cabe.length]; // BFS: de dónde se llegó a cada nodo
        Arrays.fill(viene, -1);
        viene[inicio] = inicio;
        var cola = new ArrayDeque<Integer>(List.of(inicio));
        while (!cola.isEmpty()) {
            int nodo = cola.poll();
            for (int v = 0; v < cabe.length; v++) {
                if (resto[nodo][v] > 0 && viene[v] < 0) {
                    viene[v] = nodo;
                    cola.add(v);
                }
            }
        }
        if (viene[fin] < 0) return pasan; // ya no hay camino con hueco
        int pasa = Integer.MAX_VALUE;
        for (int v = fin; v != inicio; v = viene[v]) pasa = Math.min(pasa, resto[viene[v]][v]); // el más estrecho
        for (int v = fin; v != inicio; v = viene[v]) {
            resto[viene[v]][v] -= pasa;
            resto[v][viene[v]] += pasa; // se apunta la vuelta
        }
        pasan.add(pasa);
    }
}
// @fin

void main() {
    int[][] g = {{0, 9, 6, 0, 0, 0}, {0, 0, 3, 5, 0, 0}, {0, 0, 0, 0, 8, 0}, {0, 0, 0, 0, 0, 7}, {0, 0, 0, 2, 0, 7}, {0, 0, 0, 0, 0, 0}};
    IO.println(caminos(g, 0, 5).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
