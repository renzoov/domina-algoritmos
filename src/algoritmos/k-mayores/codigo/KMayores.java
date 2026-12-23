// @mostrar
int[] kMayores(int[] xs, int k) {
    int[] m = Arrays.copyOf(xs, k); // los k primeros, en un montículo de mínimos
    for (int i = k / 2 - 1; i >= 0; i--) hundir(m, i);
    for (int i = k; i < xs.length; i++) {
        if (xs[i] > m[0]) { // gana al peor de los elegidos
            m[0] = xs[i];
            hundir(m, 0);
        }
    }
    return m;
}

void hundir(int[] m, int i) {
    while (2 * i + 1 < m.length) {
        int h = 2 * i + 1;
        if (h + 1 < m.length && m[h + 1] < m[h]) h++;
        if (m[i] <= m[h]) break;
        int t = m[i];
        m[i] = m[h];
        m[h] = t;
        i = h;
    }
}
// @fin

void main() {
    IO.println(Arrays.stream(kMayores(new int[]{5, 2, 9, 4, 7, 1, 8}, 3)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
