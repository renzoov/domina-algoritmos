int[][] g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
Console.WriteLine(string.Join(" ", Camino(g, 0, 5)));
Console.WriteLine(string.Join(" ", Camino(g, 5, 6)));

// @mostrar
static List<int> Camino(int[][] red, int a, int b)
{
    var padre = new int[red.Length]; // quién descubrió a cada uno
    Array.Fill(padre, -1);
    padre[a] = a;
    var cola = new Queue<int>([a]);
    while (cola.Count > 0 && padre[b] == -1)
    {
        int nodo = cola.Dequeue();
        foreach (int v in red[nodo])
        {
            if (padre[v] != -1) continue;
            padre[v] = nodo;
            cola.Enqueue(v);
        }
    }
    if (padre[b] == -1) return []; // no se puede llegar
    List<int> pasos = [b];
    while (b != a) // del final al principio
    {
        b = padre[b];
        pasos.Add(b);
    }
    pasos.Reverse();
    return pasos;
}
// @fin
