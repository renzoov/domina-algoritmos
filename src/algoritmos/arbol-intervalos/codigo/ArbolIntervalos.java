// @mostrar
class ArbolIntervalos {
    int[][] c; // por inicio
    int[] tope; // el final más tardío del subárbol

    ArbolIntervalos(int[][] citas) {
        c = citas.clone();
        Arrays.sort(c, Comparator.comparingInt(z -> z[0]));
        tope = new int[c.length];
        prepara(0, c.length - 1);
    }

    int prepara(int x, int y) { // la raíz del tramo es el medio
        if (x > y) return Integer.MIN_VALUE;
        int m = (x + y) / 2;
        tope[m] = Math.max(c[m][1], Math.max(prepara(x, m - 1), prepara(m + 1, y)));
        return tope[m];
    }

    int chocan(int a, int b) { return cuenta(a, b, 0, c.length - 1); }

    int cuenta(int a, int b, int x, int y) {
        if (x > y) return 0;
        int m = (x + y) / 2;
        if (tope[m] < a) return 0; // aquí todo acaba antes
        int n = cuenta(a, b, x, m - 1);
        if (c[m][0] <= b) { // si no, a la derecha tampoco
            if (c[m][1] >= a) n++;
            n += cuenta(a, b, m + 1, y);
        }
        return n;
    }
}
// @fin

void main() {
    var t = new ArbolIntervalos(new int[][]{{1, 3}, {2, 8}, {5, 6}, {7, 12}, {10, 11}, {14, 15}});
    IO.println(t.chocan(6, 7));
    IO.println(t.chocan(4, 4));
    IO.println(t.chocan(13, 13));
}
