Func<long, long>[] costes = [n => n * n, n => n * n * n, n => 1L << (int)n, Factorial];
Console.WriteLine(string.Join(" ", costes.Select(c => Mayor(c, 1_000_000_000))));
Console.WriteLine(string.Join(" ", costes.Select(c => Mayor(c, 1_000_000_000_000))));

// @mostrar
static long Mayor(Func<long, long> coste, long limite) // el n más grande que aún cabe
{
    long n = 0;
    while (coste(n + 1) <= limite) n++;
    return n;
}

static long Factorial(long n) => n < 2 ? 1 : n * Factorial(n - 1);
// @fin
