// @mostrar
int viajante(int[][] km) {
    int n = km.length, lejos = Integer.MAX_VALUE / 2;
    var mejor = new int[1 << n][n]; // mejor[grupo][a]: visitar el grupo y acabar en a
    for (int[] fila : mejor) Arrays.fill(fila, lejos);
    mejor[1][0] = 0; // el grupo {0}
    for (int grupo = 1; grupo < 1 << n; grupo++) {
        for (int a = 0; a < n; a++) {
            if (mejor[grupo][a] == lejos) continue;
            for (int b = 0; b < n; b++) {
                if ((grupo >> b & 1) == 1) continue; // b ya está en el grupo
                int nuevo = grupo | 1 << b;
                mejor[nuevo][b] = Math.min(mejor[nuevo][b], mejor[grupo][a] + km[a][b]);
            }
        }
    }
    int total = lejos;
    for (int a = 0; a < n; a++) total = Math.min(total, mejor[(1 << n) - 1][a] + km[a][0]);
    return total;
}
// @fin

void main() {
    int[][] g = {{0, 18, 14, 25, 14, 11}, {18, 0, 22, 10, 8, 11}, {14, 22, 0, 32, 15, 21}, {25, 10, 32, 0, 18, 15}, {14, 8, 15, 18, 0, 12}, {11, 11, 21, 15, 12, 0}};
    IO.println(viajante(g));
}
