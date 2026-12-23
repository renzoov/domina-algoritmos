// @mostrar
int[] grupos(int[] numeros, int meta) { // todos positivos
    return probar(numeros, meta, 0, 0, Arrays.stream(numeros).sum());
}

int[] probar(int[] numeros, int meta, int k, int suma, int resto) {
    if (suma == meta) return new int[] {1, 1};
    if (suma > meta || suma + resto < meta) return new int[] {0, 1}; // se pasó, o ya no llega: se corta
    int x = numeros[k];
    int[] con = probar(numeros, meta, k + 1, suma + x, resto - x);
    int[] sin = probar(numeros, meta, k + 1, suma, resto - x);
    return new int[] {con[0] + sin[0], con[1] + sin[1] + 1}; // hallados y nodos
}
// @fin

void main() {
    var xs = new int[]{7, 5, 4, 2};
    IO.println(Arrays.stream(grupos(xs, 9)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
