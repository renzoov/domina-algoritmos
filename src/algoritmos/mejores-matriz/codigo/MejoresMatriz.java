// @mostrar
int cuantos(int[][] m, int x) { // cuántos hay menores o iguales que x
    int f = m.length - 1, c = 0, total = 0; // desde la esquina de abajo a la izquierda
    while (f >= 0 && c < m.length) {
        if (m[f][c] <= x) {
            total += f + 1; // toda la columna, de f hacia arriba
            c++;
        } else f--;
    }
    return total;
}

int kEsimo(int[][] m, int k) {
    int desde = m[0][0], hasta = m[m.length - 1][m.length - 1];
    while (desde < hasta) {
        int medio = Math.floorDiv(desde + hasta, 2); // hacia abajo también con negativos
        if (cuantos(m, medio) >= k) hasta = medio;
        else desde = medio + 1;
    }
    return desde;
}
// @fin

void main() {
    IO.println(kEsimo(new int[][]{{1, 5, 9}, {10, 11, 13}, {12, 13, 15}}, 8));
}
