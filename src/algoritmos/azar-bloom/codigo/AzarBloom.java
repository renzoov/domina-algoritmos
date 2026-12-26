// @mostrar
record Medidas(int bits, int funciones) {}

Medidas medidas(int elementos, double error) {
    double ln2 = Math.log(2);
    int bits = (int) Math.ceil(elementos * Math.log(1 / error) / (ln2 * ln2));
    return new Medidas(bits, (int) Math.round((double) bits / elementos * ln2));
}

int[] casillas(long h1, long h2, Medidas m) { // dos hashes bastan: los demás salen de ellos
    return IntStream.range(0, m.funciones()).map(i -> (int) ((h1 + i * h2) % m.bits())).toArray();
}
// @fin

void main() {
    for (double error : new double[]{0.01, 0.001}) {
        var m = medidas(1000, error);
        IO.println(m.bits() + " " + m.funciones());
    }
    IO.println(String.join(" ", Arrays.stream(casillas(5, 7, new Medidas(20, 4))).mapToObj(String::valueOf).toList()));
}
