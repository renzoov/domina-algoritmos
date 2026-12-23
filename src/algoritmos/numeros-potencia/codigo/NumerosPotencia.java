// @mostrar
long potencia(long base, long n, long m) {
    long r = 1;
    base %= m;
    while (n > 0) {
        if ((n & 1) == 1) r = r * base % m; // este bit de n hace falta
        base = base * base % m; // la siguiente: al cuadrado
        n >>= 1;
    }
    return r;
}
// @fin

void main() {
    IO.println(potencia(7, 13, 11));
    IO.println(potencia(2, 1000000, 1000000007));
}
