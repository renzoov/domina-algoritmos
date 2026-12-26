// @mostrar
int[] pareja(int[] xs, int meta) {
    int i = 0, j = xs.length - 1;
    while (i < j) { // dos elementos distintos
        int suma = xs[i] + xs[j];
        if (suma == meta) return new int[]{i, j};
        if (suma < meta) i++; // falta: el pequeño no sirve con nadie
        else j--; // sobra: el grande no sirve con nadie
    }
    return null;
}
// @fin

void main() {
    for (int meta : new int[]{10, 20}) {
        var r = pareja(new int[]{1, 3, 4, 6, 8, 11}, meta);
        IO.println(r == null ? "no" : r[0] + " " + r[1]);
    }
}
