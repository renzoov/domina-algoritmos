// @mostrar
class Ancestros {
    int[] prof;
    int[][] arr; // arr[k][v]: subir 2^k

    Ancestros(int[] padres) { // cada padre va antes que sus hijos
        int n = padres.length, m = 33 - Integer.numberOfLeadingZeros(n);
        prof = new int[n];
        arr = new int[m][n];
        for (int v = 1; v < n; v++) {
            prof[v] = prof[padres[v]] + 1;
            arr[0][v] = padres[v];
        }
        for (int k = 1; k < m; k++)
            for (int v = 0; v < n; v++) arr[k][v] = arr[k - 1][arr[k - 1][v]];
    }

    int sube(int v, int k) {
        for (int j = 0; j < arr.length; j++)
            if ((k >> j & 1) == 1) v = arr[j][v]; // el bit j de k es 1
        return v;
    }

    int comun(int a, int b) {
        if (prof[a] < prof[b]) return comun(b, a);
        a = sube(a, prof[a] - prof[b]); // 1. igualar
        if (a == b) return a;
        for (int k = arr.length - 1; k >= 0; k--) { // 2. subir sin llegar a juntarse
            if (arr[k][a] != arr[k][b]) {
                a = arr[k][a];
                b = arr[k][b];
            }
        }
        return arr[0][a]; // 3. el padre
    }
}
// @fin

void main() {
    var t = new Ancestros(new int[]{-1, 0, 1, 2, 3, 4, 1, 6, 7});
    IO.println(t.comun(5, 8));
    IO.println(t.comun(5, 3));
    IO.println(t.sube(5, 3));
}
