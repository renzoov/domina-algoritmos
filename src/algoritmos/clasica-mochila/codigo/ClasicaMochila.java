// @mostrar
int mochila(int[][] cajas, int caben) { // cada caja: {kilos, valor}
    var t = new int[cajas.length + 1][caben + 1]; // la fila 0, sin cajas, vale 0
    for (int f = 1; f <= cajas.length; f++) {
        int kilos = cajas[f - 1][0], valor = cajas[f - 1][1];
        for (int c = 0; c <= caben; c++) {
            t[f][c] = t[f - 1][c]; // sin esta caja
            if (kilos <= c) {
                t[f][c] = Math.max(t[f][c], valor + t[f - 1][c - kilos]); // con ella
            }
        }
    }
    return t[cajas.length][caben];
}
// @fin

void main() {
    int[][] cs = {{1, 1}, {3, 4}, {4, 5}, {5, 7}};
    IO.println(mochila(cs, 7));
}
