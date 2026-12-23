int[][] g = [[2], [2, 3], [4], [4], [5], []];
Console.WriteLine(string.Join(" ", Orden(g)));

// @mostrar
static List<int> Orden(int[][] red)
{
    var faltan = new int[red.Length]; // flechas que le llegan a cada uno
    foreach (int[] vecinos in red) foreach (int v in vecinos) faltan[v]++;
    var cola = new Queue<int>();
    for (int n = 0; n < red.Length; n++) if (faltan[n] == 0) cola.Enqueue(n);
    List<int> hechos = [];
    while (cola.Count > 0)
    {
        int nodo = cola.Dequeue();
        hechos.Add(nodo);
        foreach (int v in red[nodo])
        {
            faltan[v]--; // una espera menos
            if (faltan[v] == 0) cola.Enqueue(v);
        }
    }
    return hechos.Count == red.Length ? hechos : []; // vacío: hay un ciclo
}
// @fin
