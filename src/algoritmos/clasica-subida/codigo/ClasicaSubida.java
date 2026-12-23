// @mostrar
int subida(int[] xs) {
    var d = new int[xs.length]; // d[i]: la más larga que acaba justo en i
    int mejor = 0;
    for (int i = 0; i < xs.length; i++) {
        d[i] = 1;
        for (int j = 0; j < i; j++) if (xs[j] < xs[i]) d[i] = Math.max(d[i], d[j] + 1);
        mejor = Math.max(mejor, d[i]);
    }
    return mejor;
}

int subidaRapida(int[] xs) {
    var finales = new int[xs.length]; // finales[k]: el menor final de una subida de k + 1
    int largo = 0;
    for (int x : xs) {
        int k = Arrays.binarySearch(finales, 0, largo, x);
        if (k < 0) k = -k - 1; // no estaba: el lugar que le toca
        finales[k] = x; // sustituye, o añade si va al final
        if (k == largo) largo++;
    }
    return largo;
}
// @fin

void main() {
    var xs = new int[]{3, 1, 4, 1, 5, 9, 2, 6};
    IO.println(subida(xs));
    IO.println(subidaRapida(xs));
}
