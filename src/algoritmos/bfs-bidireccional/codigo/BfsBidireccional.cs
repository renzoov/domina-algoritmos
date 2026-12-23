int[][] g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
Console.WriteLine(Pasos(g, 5, 6));
Console.WriteLine(Pasos(g, 0, 5));

// @mostrar
static int Pasos(int[][] red, int a, int b)
{
    if (a == b) return 0;
    Dictionary<int, int> dist = new() { [a] = 0 }, otra = new() { [b] = 0 }; // lo visto desde cada lado
    List<int> capa = [a], capaOtra = [b];
    while (capa.Count > 0 && capaOtra.Count > 0)
    {
        if (capa.Count > capaOtra.Count) // avanza siempre la más pequeña
        {
            (dist, otra) = (otra, dist);
            (capa, capaOtra) = (capaOtra, capa);
        }
        List<int> nueva = [];
        foreach (int nodo in capa)
        {
            int d = dist[nodo] + 1;
            foreach (int v in red[nodo])
            {
                if (otra.TryGetValue(v, out int resto)) return d + resto; // las dos ondas se tocan
                if (dist.TryAdd(v, d)) nueva.Add(v);
            }
        }
        capa = nueva;
    }
    return -1;
}
// @fin
