Console.WriteLine(LlegaATodos(4, [(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 1)], 0));

// @mostrar
static int LlegaATodos(int n, (int De, int A, int Tarda)[] cables, int origen)
{
    const long Nunca = long.MaxValue / 2;
    var tiempo = Enumerable.Repeat(Nunca, n).ToArray();
    tiempo[origen] = 0;
    var faltan = Enumerable.Range(0, n).ToHashSet();
    while (faltan.Count > 0)
    {
        int u = faltan.MinBy(v => tiempo[v]); // el que antes lo recibe
        faltan.Remove(u);
        foreach (var c in cables)
            if (c.De == u) tiempo[c.A] = Math.Min(tiempo[c.A], tiempo[u] + c.Tarda);
    }
    long peor = tiempo.Max();
    return peor >= Nunca ? -1 : (int)peor; // a alguno no le llega
}
// @fin
