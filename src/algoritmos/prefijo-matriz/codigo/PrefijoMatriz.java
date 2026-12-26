// @mostrar
int[][] prefijos(int[][] m) {
    var p = new int[m.length + 1][m[0].length + 1]; // una fila y una columna de ceros
    for (int f = 0; f < m.length; f++)
        for (int c = 0; c < m[0].length; c++)
            p[f + 1][c + 1] = m[f][c] + p[f][c + 1] + p[f + 1][c] - p[f][c];
    return p;
}

int rectangulo(int[][] p, int f1, int c1, int f2, int c2) { // con los extremos dentro
    return p[f2 + 1][c2 + 1] - p[f1][c2 + 1] - p[f2 + 1][c1] + p[f1][c1];
}
// @fin

void main() {
    var p = prefijos(new int[][]{{3, 1, 4, 2}, {1, 5, 9, 2}, {6, 5, 3, 5}});
    IO.println(rectangulo(p, 1, 1, 2, 2));
}
