// @mostrar
static final long M = 1_000_000_007;

long[][] por(long[][] a, long[][] b) { // dos matrices de 2 × 2
    var r = new long[2][2];
    for (int f = 0; f < 2; f++) {
        for (int c = 0; c < 2; c++) r[f][c] = (a[f][0] * b[0][c] + a[f][1] * b[1][c]) % M;
    }
    return r;
}

long fibonacci(long n) {
    long[][] r = {{1, 0}, {0, 1}}; // la que no cambia nada, como el 1
    long[][] b = {{1, 1}, {1, 0}}; // un paso de Fibonacci
    while (n > 0) {
        if ((n & 1) == 1) r = por(r, b);
        b = por(b, b);
        n >>= 1;
    }
    return r[0][1];
}
// @fin

void main() {
    IO.println(fibonacci(10));
    IO.println(fibonacci(1000000000));
}
