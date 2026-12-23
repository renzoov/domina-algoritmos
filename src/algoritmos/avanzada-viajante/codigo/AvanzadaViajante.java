// @mostrar
List<Integer> vuelta(int[][] km) {
    int n = km.length, todas = (1 << n) - 1; // todos los bits encendidos
    int[][] d = new int[todas + 1][n], antes = new int[todas + 1][n]; // d[grupo][a]: acabando en a
    for (int[] fila : d) Arrays.fill(fila, Integer.MAX_VALUE / 2);
    d[1][0] = 0; // solo la 0
    for (int g = 1; g <= todas; g++) {
        for (int a = 0; a < n; a++) {
            for (int b = 1; b < n; b++) {
                if ((g >> b & 1) == 1) continue; // b ya está en el grupo
                int nuevo = g | 1 << b, total = d[g][a] + km[a][b];
                if (total < d[nuevo][b]) {
                    d[nuevo][b] = total;
                    antes[nuevo][b] = a; // de qué ciudad se vino
                }
            }
        }
    }
    int a = 1; // la última antes de volver
    for (int c = 2; c < n; c++) if (d[todas][c] + km[c][0] < d[todas][a] + km[a][0]) a = c;
    var ruta = new ArrayList<Integer>(List.of(0));
    for (int g = todas; g > 1; ) { // se deshace el camino
        ruta.addFirst(a);
        int previa = antes[g][a];
        g ^= 1 << a;
        a = previa;
    }
    ruta.addFirst(0);
    return ruta;
}
// @fin

void main() {
    int[][] km = {{0, 4, 9, 7}, {4, 0, 3, 8}, {9, 3, 0, 2}, {7, 8, 2, 0}};
    IO.println(vuelta(km).stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
