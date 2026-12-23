// @mostrar
List<Integer> prim(int[][][] red) {
    int n = red.length;
    var cable = new int[n]; // el más barato que lo une con la zona
    var dentro = new boolean[n];
    Arrays.fill(cable, Integer.MAX_VALUE);
    cable[0] = 0;
    var elegidas = new ArrayList<Integer>();
    for (int vuelta = 0; vuelta < n; vuelta++) {
        int nodo = -1;
        for (int x = 0; x < n; x++) {
            if (!dentro[x] && (nodo < 0 || cable[x] < cable[nodo])) nodo = x;
        }
        dentro[nodo] = true; // entra en la zona
        if (nodo != 0) elegidas.add(cable[nodo]);
        for (int[] a : red[nodo]) {
            if (!dentro[a[0]]) cable[a[0]] = Math.min(cable[a[0]], a[1]); // sin sumar
        }
    }
    return elegidas;
}
// @fin

void main() {
    int[][][] g = {{{1, 6}, {2, 5}}, {{0, 6}, {2, 2}, {3, 7}}, {{0, 5}, {1, 2}, {3, 8}, {4, 9}}, {{1, 7}, {2, 8}, {4, 3}, {5, 4}}, {{2, 9}, {3, 3}, {5, 1}}, {{3, 4}, {4, 1}}};
    IO.println(prim(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
