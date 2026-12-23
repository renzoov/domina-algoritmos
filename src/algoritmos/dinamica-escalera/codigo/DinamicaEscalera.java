// @mostrar
long escalera(int n, int[] saltos) {
    var maneras = new long[n + 1];
    maneras[0] = 1; // al suelo se llega de una manera
    for (int i = 1; i <= n; i++) {
        for (int s : saltos) {
            if (s <= i) maneras[i] += maneras[i - s]; // el último salto fue de s
        }
    }
    return maneras[n];
}
// @fin

void main() {
    var xs = new int[]{1, 2};
    var ys = new int[]{1, 2, 3};
    IO.println(escalera(8, xs));
    IO.println(escalera(8, ys));
}
