// @mostrar
String cabe(double n, double limite) {
    double f = 1;
    for (int i = 2; i <= n && f <= limite; i++) f *= i; // factorial, parando en cuanto se pasa
    if (f <= limite) return "n!";
    if (Math.pow(2, n) <= limite) return "2^n";
    if (n * n * n <= limite) return "n^3";
    if (n * n <= limite) return "n^2";
    if (n * Math.log(n) / Math.log(2) <= limite) return "n log n";
    return n <= limite ? "n" : "log n";
}
// @fin

void main() {
    for (int n : new int[] {10, 20, 300, 5000, 100000, 10000000, 1000000000}) IO.println(n + " " + cabe(n, 1e8));
}
