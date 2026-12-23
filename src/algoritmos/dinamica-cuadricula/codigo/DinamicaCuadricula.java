// @mostrar
int masBarato(int[][] precio) {
    int alto = precio.length, ancho = precio[0].length;
    var d = new int[alto][ancho]; // d[f][c]: lo mínimo para llegar ahí
    for (int f = 0; f < alto; f++) {
        for (int c = 0; c < ancho; c++) {
            int antes = f == 0 && c == 0 ? 0 : Integer.MAX_VALUE;
            if (f > 0) antes = Math.min(antes, d[f - 1][c]); // desde arriba
            if (c > 0) antes = Math.min(antes, d[f][c - 1]); // desde la izquierda
            d[f][c] = antes + precio[f][c];
        }
    }
    return d[alto - 1][ancho - 1];
}
// @fin

void main() {
    int[][] t = {{1, 3, 1, 5}, {2, 8, 1, 2}, {4, 1, 6, 1}};
    IO.println(masBarato(t));
}
