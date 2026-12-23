int[][] g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
int[] o = [5, 6];
Console.WriteLine(string.Join(" ", Distancias(g, o)));

// @mostrar
static int[] Distancias(int[][] red, int[] origenes)
{
    var dist = new int[red.Length];
    Array.Fill(dist, -1);
    foreach (int o in origenes) dist[o] = 0; // todos empiezan a distancia 0
    var cola = new Queue<int>(origenes); // y todos entran en la cola
    while (cola.Count > 0)
    {
        int nodo = cola.Dequeue();
        foreach (int v in red[nodo])
        {
            if (dist[v] != -1) continue;
            dist[v] = dist[nodo] + 1;
            cola.Enqueue(v);
        }
    }
    return dist;
}
// @fin
