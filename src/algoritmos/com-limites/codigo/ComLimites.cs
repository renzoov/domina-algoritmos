foreach (int n in new[] { 10, 20, 300, 5000, 100000, 10000000, 1000000000 }) Console.WriteLine($"{n} {Cabe(n)}");

// @mostrar
static string Cabe(double n, double limite = 1e8)
{
    double f = 1;
    for (int i = 2; i <= n && f <= limite; i++) f *= i; // factorial, parando en cuanto se pasa
    if (f <= limite) return "n!";
    if (Math.Pow(2, n) <= limite) return "2^n";
    if (n * n * n <= limite) return "n^3";
    if (n * n <= limite) return "n^2";
    if (n * Math.Log2(n) <= limite) return "n log n";
    return n <= limite ? "n" : "log n";
}
// @fin
