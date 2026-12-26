Console.WriteLine(Pares([3, 1, 4, 1, 5, 9, 2, 6], 5));
Console.WriteLine(Pares(Enumerable.Range(1, 200000), 5));

// @mostrar
static long Pares(IEnumerable<int> numeros, int k)
{
    var vistos = new int[k]; // cuántos han pasado con cada resto
    long total = 0;          // con int se desborda
    foreach (int x in numeros)
    {
        int r = x % k;
        total += vistos[(k - r) % k]; // los que completan a x
        vistos[r]++;
    }
    return total;
}
// @fin
