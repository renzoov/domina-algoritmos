// @mostrar
long potencia(long base, long exp, long p) { // base^exp, y el resto entre p
    long sale = 1;
    while (exp > 0) {
        if (exp % 2 == 1) sale = sale * base % p;
        base = base * base % p;
        exp /= 2;
    }
    return sale;
}
// @fin

void main() {
    long p = 23, g = 5; // públicos: los conoce todo el mundo
    long secretoAna = 6, secretoLuis = 15; // no salen nunca de casa
    long enviaAna = potencia(g, secretoAna, p), enviaLuis = potencia(g, secretoLuis, p); // esto sí se ve pasar
    IO.println(enviaAna + " " + enviaLuis);
    IO.println(potencia(enviaLuis, secretoAna, p) + " " + potencia(enviaAna, secretoLuis, p));
}
