(int, int, int)[] a = [(0, 1, 6), (0, 2, 5), (1, 2, 2), (1, 3, 7), (2, 3, 8), (2, 4, 9), (3, 4, 3), (3, 5, 4), (4, 5, 1)];
Console.WriteLine(string.Join(" ", Kruskal(6, a)));

// @mostrar
static List<int> Kruskal(int n, (int, int, int)[] aristas)
{
    int[] jefe = [.. Enumerable.Range(0, n)]; // unión-búsqueda: cada nodo, su propio jefe
    int Busca(int x)
    {
        while (jefe[x] != x) x = jefe[x] = jefe[jefe[x]]; // acorta el camino
        return x;
    }
    List<int> elegidas = [];
    foreach (var (a, b, precio) in aristas.OrderBy(x => x.Item3)) // de barata a cara
    {
        int ra = Busca(a), rb = Busca(b);
        if (ra == rb) continue; // ya estaban unidos
        jefe[ra] = rb;
        elegidas.Add(precio);
    }
    return elegidas;
}
// @fin
