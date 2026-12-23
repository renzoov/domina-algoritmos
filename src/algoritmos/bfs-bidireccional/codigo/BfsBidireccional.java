// @mostrar
int pasos(int[][] red, int a, int b) {
    if (a == b) return 0;
    var dist = new HashMap<Integer, Integer>(Map.of(a, 0)); // lo visto desde cada lado
    var otra = new HashMap<Integer, Integer>(Map.of(b, 0));
    List<Integer> capa = List.of(a), capaOtra = List.of(b);
    while (!capa.isEmpty() && !capaOtra.isEmpty()) {
        if (capa.size() > capaOtra.size()) { // avanza siempre la más pequeña
            var d = dist; dist = otra; otra = d;
            var c = capa; capa = capaOtra; capaOtra = c;
        }
        var nueva = new ArrayList<Integer>();
        for (int nodo : capa) {
            int d = dist.get(nodo) + 1;
            for (int v : red[nodo]) {
                if (otra.containsKey(v)) return d + otra.get(v); // las dos ondas se tocan
                if (dist.putIfAbsent(v, d) == null) nueva.add(v);
            }
        }
        capa = nueva;
    }
    return -1;
}
// @fin

void main() {
    int[][] g = {{2, 4}, {4, 6}, {0, 3}, {2, 4, 5}, {0, 1, 3}, {3}, {1}};
    IO.println(pasos(g, 5, 6));
    IO.println(pasos(g, 0, 5));
}
