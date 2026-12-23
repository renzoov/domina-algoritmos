Console.WriteLine(string.Join(" ", Divisores(36)));

// @mostrar
static List<int> Divisores(int n)
{
    List<int> pequenos = [], grandes = [];
    for (int d = 1; (long)d * d <= n; d++) // hasta la raíz
    {
        if (n % d != 0) continue;
        pequenos.Add(d);
        if (d * d != n) grandes.Add(n / d); // la raíz, una sola vez
    }
    grandes.Reverse();
    return [.. pequenos, .. grandes];
}
// @fin
