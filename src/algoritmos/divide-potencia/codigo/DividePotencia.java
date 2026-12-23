// @mostrar
long potencia(long base, int n) {
    if (n == 0) return 1;
    long mitad = potencia(base, n / 2); // una sola llamada
    long cuadrado = mitad * mitad;
    return n % 2 == 1 ? cuadrado * base : cuadrado; // impar: falta una
}
// @fin

void main() {
    IO.println(potencia(3, 13));
    IO.println(potencia(2, 20));
}
