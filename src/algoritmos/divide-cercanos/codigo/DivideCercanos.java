// @mostrar
int cercanos(int[][] puntos) { // vienen ordenados por x
    int n = puntos.length;
    if (n < 2) return Integer.MAX_VALUE;
    int linea = puntos[n / 2][0];
    int mejor = Math.min(cercanos(Arrays.copyOfRange(puntos, 0, n / 2)), cercanos(Arrays.copyOfRange(puntos, n / 2, n)));
    var franja = new ArrayList<int[]>();
    for (int[] p : puntos) if ((p[0] - linea) * (p[0] - linea) < mejor) franja.add(p);
    franja.sort(Comparator.comparingInt(p -> p[1])); // de arriba abajo
    for (int i = 0; i < franja.size(); i++) {
        for (int j = i + 1; j < franja.size(); j++) {
            int dx = franja.get(i)[0] - franja.get(j)[0], dy = franja.get(i)[1] - franja.get(j)[1];
            if (dy * dy >= mejor) break; // los siguientes están aún más lejos
            mejor = Math.min(mejor, dx * dx + dy * dy);
        }
    }
    return mejor;
}
// @fin

void main() {
    int[][] p = {{2, 3}, {5, 14}, {8, 7}, {13, 12}, {18, 4}, {22, 10}, {25, 11}, {29, 3}, {33, 14}, {38, 6}};
    IO.println(cercanos(p));
}
