// @mostrar
class ArbolPerezoso {
    int n;
    long[] t, pend; // sumas al día, y lo que falta pasar a los hijos

    ArbolPerezoso(int[] xs) {
        n = xs.length;
        t = new long[4 * n];
        pend = new long[4 * n];
        for (int p = 0; p < n; p++) agrega(p, p, xs[p]);
    }

    void aplica(int i, int largo, long d) {
        t[i] += d * largo;
        pend[i] += d;
    }

    void baja(int i, int x, int m, int y) { // repartir lo pendiente
        aplica(2 * i, m - x + 1, pend[i]);
        aplica(2 * i + 1, y - m, pend[i]);
        pend[i] = 0;
    }

    void agrega(int a, int b, long d) { pon(a, b, d, 1, 0, n - 1); }

    void pon(int a, int b, long d, int i, int x, int y) {
        if (y < a || b < x) return;
        if (a <= x && y <= b) { // dentro del todo: apuntar y parar
            aplica(i, y - x + 1, d);
            return;
        }
        int m = (x + y) / 2;
        baja(i, x, m, y);
        pon(a, b, d, 2 * i, x, m);
        pon(a, b, d, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1];
    }

    long suma(int a, int b) { return pide(a, b, 1, 0, n - 1); }

    long pide(int a, int b, int i, int x, int y) {
        if (y < a || b < x) return 0;
        if (a <= x && y <= b) return t[i];
        int m = (x + y) / 2;
        baja(i, x, m, y); // antes de mirar a los hijos
        return pide(a, b, 2 * i, x, m) + pide(a, b, 2 * i + 1, m + 1, y);
    }
}
// @fin

void main() {
    var t = new ArbolPerezoso(new int[]{3, 1, 4, 1, 5, 9, 2, 6});
    t.agrega(0, 3, 10);
    IO.println(t.suma(2, 5));
    t.agrega(2, 7, 1);
    IO.println(t.suma(0, 7));
}
