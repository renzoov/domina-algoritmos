// @mostrar
boolean esPotencia(int x) {
    return x > 0 && (x & (x - 1)) == 0; // un solo 1
}

long siguiente(int x) { // la menor potencia de dos que llega a x
    long p = 1;
    while (p < x) p <<= 1; // el doble
    return p;
}
// @fin

void main() {
    IO.println(esPotencia(64) ? "si" : "no");
    IO.println(esPotencia(40) ? "si" : "no");
    IO.println(siguiente(40));
}
