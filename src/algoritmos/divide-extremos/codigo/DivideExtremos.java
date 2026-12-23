// @mostrar
int[] extremos(int[] xs, int desde, int hasta) {
    if (desde == hasta) return new int[] {xs[desde], xs[desde]}; // un solo número: respuesta inmediata
    int medio = (desde + hasta) / 2; // 1. partir
    int[] a = extremos(xs, desde, medio); // 2. resolver cada mitad
    int[] b = extremos(xs, medio + 1, hasta);
    return new int[] {Math.min(a[0], b[0]), Math.max(a[1], b[1])}; // 3. juntar
}
// @fin

void main() {
    var xs = new int[]{7, 2, 9, 4, 1, 8, 6, 3};
    IO.println(Arrays.stream(extremos(xs, 0, 7)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
