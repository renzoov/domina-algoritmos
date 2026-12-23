(int, int)[][] g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]];
Console.WriteLine(string.Join(" ", Distancias(g, 0)));

// @mostrar
static int[] Distancias((int, int)[][] red, int inicio)
{
    int n = red.Length;
    var dist = new int[n];
    var cerrado = new bool[n];
    Array.Fill(dist, int.MaxValue);
    dist[inicio] = 0;
    while (true)
    {
        int nodo = -1; // el más cercano sin cerrar
        for (int x = 0; x < n; x++)
        {
            if (!cerrado[x] && (nodo < 0 || dist[x] < dist[nodo])) nodo = x;
        }
        if (nodo < 0 || dist[nodo] == int.MaxValue) return dist; // no queda a dónde ir
        cerrado[nodo] = true; // su distancia ya es definitiva
        foreach (var (v, peso) in red[nodo])
        {
            dist[v] = Math.Min(dist[v], dist[nodo] + peso); // ¿mejora pasando por aquí?
        }
    }
}
// @fin
