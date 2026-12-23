// @mostrar
class Fenwick {
    long[] t;

    Fenwick(int[] xs) {
        t = new long[xs.length + 1]; // la casilla 0 no se usa
        for (int i = 0; i < xs.length; i++) agrega(i + 1, xs[i]);
    }

    void agrega(int i, long d) { // posiciones desde 1
        for (; i < t.length; i += i & -i) t[i] += d; // el siguiente que contiene a i
    }

    long primeros(int i) { // suma de los i primeros
        long s = 0;
        for (; i > 0; i -= i & -i) s += t[i]; // quitar el último 1
        return s;
    }
}
// @fin

void main() {
    var f = new Fenwick(new int[]{3, 1, 4, 1, 5, 9, 2, 6});
    IO.println(f.primeros(6));
    f.agrega(3, 10);
    IO.println(f.primeros(6));
    IO.println(f.primeros(2));
}
