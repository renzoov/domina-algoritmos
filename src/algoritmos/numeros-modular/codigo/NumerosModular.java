// @mostrar
long resta(long a, long b, long m) {
    return Math.floorMod(a - b, m); // como %, pero nunca sale negativo
}

long inverso(long a, long m) {
    long r = m, r2 = a % m; // los restos de Euclides
    long t = 0, t2 = 1; // cuántas veces a hay en cada resto
    while (r2 != 0) {
        long q = r / r2, r3 = r - q * r2, t3 = t - q * t2;
        r = r2;
        r2 = r3;
        t = t2;
        t2 = t3;
    }
    return Math.floorMod(t, m); // solo si el último resto, r, es 1
}
// @fin

void main() {
    IO.println(resta(3, 8, 12));
    IO.println(inverso(3, 11));
}
