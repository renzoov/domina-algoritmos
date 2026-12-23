int[] xs = [3, 1, 4, 1, 5, 9, 2, 6];
Console.WriteLine(Subida(xs));
Console.WriteLine(SubidaRapida(xs));

// @mostrar
static int Subida(int[] xs)
{
    var d = new int[xs.Length]; // d[i]: la más larga que acaba justo en i
    for (int i = 0; i < xs.Length; i++)
    {
        d[i] = 1;
        for (int j = 0; j < i; j++) if (xs[j] < xs[i]) d[i] = Math.Max(d[i], d[j] + 1);
    }
    return d.DefaultIfEmpty(0).Max();
}

static int SubidaRapida(int[] xs)
{
    List<int> finales = []; // finales[k]: el menor final de una subida de k + 1
    foreach (int x in xs)
    {
        int k = finales.BinarySearch(x);
        if (k < 0) k = ~k; // no estaba: el lugar que le toca
        if (k == finales.Count) finales.Add(x);
        else finales[k] = x; // sustituye
    }
    return finales.Count;
}
// @fin
