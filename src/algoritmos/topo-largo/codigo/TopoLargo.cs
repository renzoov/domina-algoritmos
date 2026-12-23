int[][] g = [[2], [2, 3], [4], [4], [5], []];
int[] d = [3, 2, 4, 1, 2, 5];
Console.WriteLine(string.Join(" ", Termina(g, d)));

// @mostrar
static int[] Termina(int[][] red, int[] dura)
{
    var faltan = new int[red.Length];
    foreach (int[] vecinos in red) foreach (int v in vecinos) faltan[v]++;
    int[] fin = [.. dura]; // si no espera a nadie, acaba en lo que dura
    var cola = new Queue<int>();
    for (int n = 0; n < red.Length; n++) if (faltan[n] == 0) cola.Enqueue(n);
    while (cola.Count > 0)
    {
        int nodo = cola.Dequeue(); // su fin ya es definitivo
        foreach (int v in red[nodo])
        {
            fin[v] = Math.Max(fin[v], fin[nodo] + dura[v]); // espera al más tardío
            if (--faltan[v] == 0) cola.Enqueue(v);
        }
    }
    return fin;
}
// @fin
