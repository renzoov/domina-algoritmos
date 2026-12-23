// @mostrar
String camino(int[][] precio) {
    int alto = precio.length, ancho = precio[0].length;
    var d = new int[alto][ancho]; // 1. la tabla, como siempre
    for (int f = 0; f < alto; f++) {
        for (int c = 0; c < ancho; c++) {
            d[f][c] = precio[f][c] + (f + c == 0 ? 0 : Math.min(lee(d, f - 1, c), lee(d, f, c - 1)));
        }
    }
    int f = alto - 1, c = ancho - 1; // 2. desde el final, hacia atrás
    var pasos = new StringBuilder();
    while (f + c > 0) {
        boolean deArriba = lee(d, f - 1, c) <= lee(d, f, c - 1);
        pasos.append(deArriba ? 'A' : 'D');
        if (deArriba) f--;
        else c--;
    }
    return pasos.reverse().toString();
}

int lee(int[][] d, int f, int c) {
    return f < 0 || c < 0 ? Integer.MAX_VALUE : d[f][c];
}
// @fin

void main() {
    int[][] t = {{1, 3, 1, 5}, {2, 8, 1, 2}, {4, 1, 6, 1}};
    IO.println(camino(t));
}
