(int, int)[][] g = [[(1, 7), (2, 3)], [(0, 7), (2, 2), (3, 4)], [(0, 3), (1, 2), (3, 8), (4, 9)], [(1, 4), (2, 8), (4, 2), (5, 5)], [(2, 9), (3, 2), (5, 1)], [(3, 5), (4, 1)]];
Console.WriteLine(string.Join(" ", Camino(g, 0, 5)));

// @mostrar
static List<int> Camino((int, int)[][] red, int a, int b)
{
    var dist = new int[red.Length];
    var padre = new int[red.Length];
    Array.Fill(dist, int.MaxValue);
    dist[a] = 0;
    var monticulo = new PriorityQueue<int, int>(); // el nodo, y su distancia como prioridad
    monticulo.Enqueue(a, 0);
    while (monticulo.TryDequeue(out int nodo, out int d))
    {
        if (d > dist[nodo]) continue; // pareja vieja: ya había algo mejor
        if (nodo == b) break; // al salir, su distancia es definitiva
        foreach (var (v, peso) in red[nodo])
        {
            if (d + peso >= dist[v]) continue;
            dist[v] = d + peso;
            padre[v] = nodo;
            monticulo.Enqueue(v, dist[v]);
        }
    }
    if (dist[b] == int.MaxValue) return [];
    List<int> pasos = [b];
    while (b != a)
    {
        b = padre[b];
        pasos.Add(b);
    }
    pasos.Reverse();
    return pasos;
}
// @fin
