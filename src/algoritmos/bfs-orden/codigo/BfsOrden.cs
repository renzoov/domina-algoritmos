int[][] g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
Console.WriteLine(string.Join(" ", Bfs(g, 0)));

// @mostrar
static List<int> Bfs(int[][] red, int inicio)
{
    var vistos = new bool[red.Length];
    var cola = new Queue<int>();
    List<int> orden = [];
    vistos[inicio] = true;
    cola.Enqueue(inicio);
    while (cola.Count > 0)
    {
        int nodo = cola.Dequeue(); // el que más lleva esperando
        orden.Add(nodo);
        foreach (int v in red[nodo])
        {
            if (vistos[v]) continue;
            vistos[v] = true; // se marca al entrar, no al salir
            cola.Enqueue(v);
        }
    }
    return orden;
}
// @fin
