// @mostrar
long mayor(LongUnaryOperator coste, long limite) { // el n más grande que aún cabe
    long n = 0;
    while (coste.applyAsLong(n + 1) <= limite) n++;
    return n;
}

long factorial(long n) { return n < 2 ? 1 : n * factorial(n - 1); }

List<LongUnaryOperator> costes = List.of(n -> n * n, n -> n * n * n, n -> 1L << n, this::factorial);
// @fin

void main() {
    for (long limite : new long[]{1_000_000_000L, 1_000_000_000_000L})
        IO.println(String.join(" ", costes.stream().map(c -> "" + mayor(c, limite)).toList()));
}
