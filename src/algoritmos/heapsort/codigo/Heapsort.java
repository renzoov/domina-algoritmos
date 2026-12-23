// @mostrar
void heapsort(int[] xs) {
    int n = xs.length;
    for (int i = n / 2 - 1; i >= 0; i--) hundir(xs, i, n); // montículo de máximos
    for (int fin = n - 1; fin > 0; fin--) {
        cambiar(xs, 0, fin); // el mayor, a su sitio
        hundir(xs, 0, fin); // solo hasta fin
    }
}

void hundir(int[] xs, int i, int n) {
    while (2 * i + 1 < n) {
        int h = 2 * i + 1;
        if (h + 1 < n && xs[h + 1] > xs[h]) h++; // el mayor de los dos hijos
        if (xs[i] >= xs[h]) break;
        cambiar(xs, i, h);
        i = h;
    }
}

void cambiar(int[] xs, int a, int b) {
    int t = xs[a];
    xs[a] = xs[b];
    xs[b] = t;
}
// @fin

void main() {
    var xs = new int[]{5, 9, 3, 7, 1, 8};
    heapsort(xs);
    IO.println(Arrays.stream(xs).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
