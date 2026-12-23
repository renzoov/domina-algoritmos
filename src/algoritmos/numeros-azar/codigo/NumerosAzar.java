// @mostrar
int[] baraja(int[] xs, long semilla) { // en tu código: Collections.shuffle
    xs = xs.clone();
    for (int i = xs.length - 1; i > 0; i--) { // del final al principio
        semilla = semilla * 48271 % 2147483647; // el siguiente número
        int j = (int) (semilla % (i + 1)), x = xs[i]; // un puesto de 0 a i
        xs[i] = xs[j];
        xs[j] = x;
    }
    return xs;
}
// @fin

void main() {
    var xs = new int[]{1, 2, 3, 4, 5, 6};
    IO.println(Arrays.stream(baraja(xs, 2026)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
