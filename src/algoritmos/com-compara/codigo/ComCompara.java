// @mostrar
int lento(int[] xs) { // prueba todos los trozos: seguro que acierta
    int mejor = Integer.MIN_VALUE;
    for (int i = 0; i < xs.length; i++)
        for (int j = i, suma = 0; j < xs.length; j++) mejor = Math.max(mejor, suma += xs[j]);
    return mejor;
}

int rapido(int[] xs) { // el que quieres enviar
    int mejor = 0, actual = 0;
    for (int x : xs) {
        actual = Math.max(actual + x, 0);
        mejor = Math.max(mejor, actual);
    }
    return mejor;
}

String compara(long s) {
    for (int n = 1; n <= 6; n++) // primero, casos diminutos
        for (int vez = 0; vez < 100; vez++) {
            var xs = new int[n];
            for (int i = 0; i < n; i++) xs[i] = (int) ((s = s * 48271 % 2147483647) % 7 - 3);
            if (lento(xs) != rapido(xs)) return Arrays.toString(xs) + " " + lento(xs) + " " + rapido(xs);
        }
    return "ninguno falla";
}
// @fin

void main() {
    IO.println(compara(2026));
}
