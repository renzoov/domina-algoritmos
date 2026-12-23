Console.WriteLine(string.Join(" ", Criba(50)));

// @mostrar
static List<int> Criba(int n)
{
    var tachado = new bool[n + 1]; // empieza todo sin tachar
    List<int> primos = [];
    for (int p = 2; p <= n; p++)
    {
        if (tachado[p]) continue;
        primos.Add(p);
        for (long m = (long)p * p; m <= n; m += p) tachado[m] = true; // lo de antes ya está tachado
    }
    return primos;
}
// @fin
