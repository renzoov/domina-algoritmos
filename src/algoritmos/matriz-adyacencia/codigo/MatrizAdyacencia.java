// @mostrar
class Matriz {
    boolean[][] m; // una fila por nodo

    Matriz(int n) { m = new boolean[n][n]; }

    void une(int a, int b) { m[a][b] = m[b][a] = true; } // en los dos sentidos

    boolean hay(int a, int b) { return m[a][b]; }

    int grado(int a) { // hay que mirar la fila entera
        int c = 0;
        for (boolean x : m[a]) if (x) c++;
        return c;
    }
}
// @fin

void main() {
    var g = new Matriz(5);
    g.une(0, 1);
    g.une(0, 2);
    g.une(1, 2);
    g.une(1, 3);
    g.une(3, 4);
    IO.println(g.hay(1, 3) ? "si" : "no");
    IO.println(g.hay(1, 4) ? "si" : "no");
    IO.println(g.grado(1));
}
