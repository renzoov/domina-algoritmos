// @mostrar
long karatsuba(long x, long y) {
    if (x < 10 || y < 10) return x * y; // una cifra: tabla de multiplicar
    long corte = (long) Math.pow(10, String.valueOf(Math.max(x, y)).length() / 2);
    long a = x / corte, b = x % corte; // x = a · corte + b
    long c = y / corte, d = y % corte;
    long altas = karatsuba(a, c);
    long bajas = karatsuba(b, d);
    long medio = karatsuba(a + b, c + d) - altas - bajas; // el tercer producto
    return altas * corte * corte + medio * corte + bajas;
}
// @fin

void main() {
    IO.println(karatsuba(1234, 5678));
}
