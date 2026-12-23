// @mostrar
void construir(int[] xs) {
    // Las hojas ya cumplen: se empieza por el último padre
    for (int i = xs.length / 2 - 1; i >= 0; i--) hundir(xs, i);
}

void hundir(int[] xs, int i) {
    int n = xs.length;
    while (2 * i + 1 < n) {
        int h = 2 * i + 1;
        if (h + 1 < n && xs[h + 1] < xs[h]) h++;
        if (xs[i] <= xs[h]) break;
        int t = xs[i];
        xs[i] = xs[h];
        xs[h] = t;
        i = h;
    }
}
// @fin

void main() {
    var xs = new int[]{9, 7, 5, 3, 8, 2, 1};
    construir(xs);
    IO.println(Arrays.stream(xs).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
