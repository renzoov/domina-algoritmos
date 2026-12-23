// @mostrar
class SumasPrefijo {
    long[] p; // p[i]: suma de los i primeros

    SumasPrefijo(int[] xs) {
        p = new long[xs.length + 1];
        for (int i = 0; i < xs.length; i++) p[i + 1] = p[i] + xs[i];
    }

    long suma(int a, int b) { // de a hasta b, los dos incluidos
        return p[b + 1] - p[a];
    }
}
// @fin

void main() {
    var s = new SumasPrefijo(new int[]{3, 1, 4, 1, 5, 9, 2, 6});
    IO.println(s.suma(2, 5));
    IO.println(s.suma(0, 7));
}
