var d = Prepara(10, [(0, 5, 2), (5, 1, 3), (1, 7, 2), (7, 2, 4), (2, 8, 1), (8, 3, 3),
    (3, 6, 2), (6, 4, 1), (5, 6, 9), (4, 9, 2), (9, 0, 5), (7, 8, 4)]);
var (a, b) = (Sube(d, 0), Sube(d, 3));
Console.WriteLine(a.Keys.Where(b.ContainsKey).Min(v => a[v] + b[v])); // el mejor encuentro
Console.WriteLine($"{a.Count} {b.Count}");

// @mostrar
static int[,] Prepara(int n, (int, int, int)[] calles) // una vez, con calma
{
    var d = new int[n, n];
    for (int a = 0; a < n; a++)
        for (int b = 0; b < n; b++) d[a, b] = 1_000_000_000;
    foreach (var (a, b, km) in calles) d[a, b] = d[b, a] = km;
    for (int v = 0; v < n; v++) // quita los cruces, del menos al más importante
        for (int a = v + 1; a < n; a++)
            for (int b = v + 1; b < n; b++) d[a, b] = Math.Min(d[a, b], d[a, v] + d[v, b]); // y deja un atajo
    return d;
}

static Dictionary<int, int> Sube(int[,] d, int desde) // siempre a cruces más importantes
{
    var km = new Dictionary<int, int> { [desde] = 0 };
    int n = d.GetLength(0);
    for (int v = desde; v < n; v++)
    {
        if (!km.TryGetValue(v, out int van)) continue;
        for (int w = v + 1; w < n; w++)
            if (d[v, w] < 1_000_000_000) km[w] = Math.Min(km.GetValueOrDefault(w, int.MaxValue), van + d[v, w]);
    }
    return km;
}
// @fin
