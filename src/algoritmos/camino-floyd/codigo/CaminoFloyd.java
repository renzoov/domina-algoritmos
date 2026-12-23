// @mostrar
class Distancias {
    static final int INFINITO = 1_000_000_000; // sumar dos no se sale del int
    final int[][] d;

    Distancias(int n, int[][] aristas) {
        d = new int[n][n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(d[i], INFINITO);
            d[i][i] = 0;
        }
        for (int[] a : aristas) d[a[0]][a[1]] = Math.min(d[a[0]][a[1]], a[2]);
        for (int k = 0; k < n; k++) { // ahora también se puede pasar por k
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
                }
            }
        }
    }

    int entre(int a, int b) { return d[a][b]; }
}
// @fin

void main() {
    int[][] a = {{0, 1, 3}, {1, 2, 2}, {2, 3, 1}, {0, 2, 8}, {3, 0, 4}};
    var t = new Distancias(4, a);
    IO.println(t.entre(0, 3));
    IO.println(t.entre(2, 1));
}
