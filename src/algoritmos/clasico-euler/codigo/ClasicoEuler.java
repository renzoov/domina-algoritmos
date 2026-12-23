// @mostrar
List<Integer> recorrido(int[][] lineas) { // lineas[a][b]: cuántas unen a con b
    int n = lineas.length;
    var quedan = Arrays.stream(lineas).map(int[]::clone).toArray(int[][]::new);
    var impares = new ArrayList<Integer>();
    for (int x = 0; x < n; x++) if (Arrays.stream(lineas[x]).sum() % 2 == 1) impares.add(x);
    var camino = new ArrayList<Integer>();
    if (impares.size() > 2) return camino; // imposible
    var pila = new ArrayDeque<Integer>(List.of(impares.isEmpty() ? 0 : impares.getFirst()));
    while (!pila.isEmpty()) {
        int x = pila.peek(), v = 0;
        while (v < n && quedan[x][v] == 0) v++;
        if (v == n) {
            camino.add(pila.pop()); // sin salida: se apunta y se retrocede
        } else {
            quedan[x][v]--; // se borra la línea en los dos sentidos
            quedan[v][x]--;
            pila.push(v);
        }
    }
    return camino;
}
// @fin

void main() {
    int[][] g = {{0, 1, 1, 1, 0}, {1, 0, 1, 1, 0}, {1, 1, 0, 1, 1}, {1, 1, 1, 0, 1}, {0, 0, 1, 1, 0}};
    IO.println(recorrido(g).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
