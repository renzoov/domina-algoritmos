// @mostrar
List<Integer> kruskal(int n, int[][] aristas) {
    var jefe = new int[n]; // unión-búsqueda: cada nodo, su propio jefe
    for (int i = 0; i < n; i++) jefe[i] = i;
    var orden = aristas.clone();
    Arrays.sort(orden, Comparator.comparingInt(a -> a[2])); // de barata a cara
    var elegidas = new ArrayList<Integer>();
    for (int[] a : orden) {
        int ra = busca(jefe, a[0]), rb = busca(jefe, a[1]);
        if (ra != rb) { // une dos grupos distintos
            jefe[ra] = rb;
            elegidas.add(a[2]);
        }
    }
    return elegidas;
}

int busca(int[] jefe, int x) {
    while (jefe[x] != x) x = jefe[x] = jefe[jefe[x]]; // acorta el camino
    return x;
}
// @fin

void main() {
    int[][] a = {{0, 1, 6}, {0, 2, 5}, {1, 2, 2}, {1, 3, 7}, {2, 3, 8}, {2, 4, 9}, {3, 4, 3}, {3, 5, 4}, {4, 5, 1}};
    IO.println(kruskal(6, a).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
