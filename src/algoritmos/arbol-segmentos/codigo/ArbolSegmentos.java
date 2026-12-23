// @mostrar
class ArbolSuma {
    int n;
    long[] t;

    ArbolSuma(int[] xs) {
        n = xs.length;
        t = new long[4 * n];
        construye(xs, 1, 0, n - 1);
    }

    void construye(int[] xs, int i, int x, int y) { // el nodo i resume de x a y
        if (x == y) {
            t[i] = xs[x];
            return;
        }
        int m = (x + y) / 2;
        construye(xs, 2 * i, x, m);
        construye(xs, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1];
    }

    long suma(int a, int b) { return pide(a, b, 1, 0, n - 1); }

    long pide(int a, int b, int i, int x, int y) {
        if (y < a || b < x) return 0; // fuera del todo
        if (a <= x && y <= b) return t[i]; // dentro del todo
        int m = (x + y) / 2; // a medias: bajar
        return pide(a, b, 2 * i, x, m) + pide(a, b, 2 * i + 1, m + 1, y);
    }

    void cambia(int p, int v) { pon(p, v, 1, 0, n - 1); }

    void pon(int p, int v, int i, int x, int y) {
        if (x == y) {
            t[i] = v;
            return;
        }
        int m = (x + y) / 2;
        if (p <= m) pon(p, v, 2 * i, x, m);
        else pon(p, v, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1]; // rehacer al volver
    }
}
// @fin

void main() {
    var t = new ArbolSuma(new int[]{3, 1, 4, 1, 5, 9, 2, 6});
    IO.println(t.suma(2, 6));
    t.cambia(4, 0);
    IO.println(t.suma(2, 6));
}
