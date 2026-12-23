// @mostrar
int[] veces(int n) {
    var cuenta = new int[n + 1];
    fib(n, cuenta);
    return cuenta;
}

long fib(int k, int[] cuenta) { // fib tal como se define, sin memoria
    cuenta[k]++;
    return k < 2 ? k : fib(k - 1, cuenta) + fib(k - 2, cuenta);
}
// @fin

void main() {
    IO.println(Arrays.stream(veces(6)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
