// @mostrar
boolean esPrimo(int n) {
    if (n < 4) return n > 1; // 2 y 3 sí; 0 y 1 no
    if (n % 2 == 0) return false; // el único par primo es el 2
    for (int d = 3; (long) d * d <= n; d += 2) { // hasta la raíz, solo impares
        if (n % d == 0) return false;
    }
    return true;
}
// @fin

void main() {
    IO.println(esPrimo(97) ? "si" : "no");
    IO.println(esPrimo(91) ? "si" : "no");
    IO.println(esPrimo(1) ? "si" : "no");
}
