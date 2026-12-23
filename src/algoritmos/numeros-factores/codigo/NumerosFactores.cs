Console.WriteLine(string.Join(" ", Factores(360)));
Console.WriteLine(string.Join(" ", Factores(84)));

// @mostrar
static List<int> Factores(int n)
{
    List<int> primos = [];
    for (int p = 2; (long)p * p <= n; p++) // n va bajando, y la raíz también
    {
        while (n % p == 0)
        {
            primos.Add(p);
            n /= p;
        }
    }
    if (n > 1) primos.Add(n); // lo que queda es primo
    return primos;
}
// @fin
