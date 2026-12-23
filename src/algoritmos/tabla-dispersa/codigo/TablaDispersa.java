// @mostrar
class TablaDispersa {
    List<int[]> t = new ArrayList<>(); // t[k][i]: mínimo de 2^k desde i

    TablaDispersa(int[] xs) {
        t.add(xs);
        for (int w = 1; 2 * w <= xs.length; w *= 2) {
            int[] u = t.getLast(), fila = new int[xs.length - 2 * w + 1];
            for (int i = 0; i < fila.length; i++) fila[i] = Math.min(u[i], u[i + w]);
            t.add(fila);
        }
    }

    int minimo(int a, int b) {
        int k = 31 - Integer.numberOfLeadingZeros(b - a + 1); // la mayor potencia que cabe
        return Math.min(t.get(k)[a], t.get(k)[b - (1 << k) + 1]);
    }
}
// @fin

void main() {
    var t = new TablaDispersa(new int[]{5, 2, 4, 7, 1, 3, 6});
    IO.println(t.minimo(0, 3));
    IO.println(t.minimo(1, 6));
    IO.println(t.minimo(2, 3));
}
