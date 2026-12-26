// @mostrar
int vidaMinima(int[][] sala) {
    int alto = sala.length, ancho = sala[0].length;
    var d = new int[alto + 1][ancho + 1]; // d[f][c]: la vida con la que hay que entrar ahí
    for (var fila : d) Arrays.fill(fila, Integer.MAX_VALUE); // fuera del mapa no se puede salir
    d[alto][ancho - 1] = 1; // tras la última sala basta con salir con 1
    for (int f = alto - 1; f >= 0; f--) // desde el final hacia el principio
        for (int c = ancho - 1; c >= 0; c--) {
            int sale = Math.min(d[f + 1][c], d[f][c + 1]);
            d[f][c] = Math.max(1, sale - sala[f][c]); // nunca se puede entrar con menos de 1
        }
    return d[0][0];
}
// @fin

void main() {
    IO.println(vidaMinima(new int[][]{{-1, -4, 2}, {-3, -2, 5}, {4, -6, -1}}));
}
