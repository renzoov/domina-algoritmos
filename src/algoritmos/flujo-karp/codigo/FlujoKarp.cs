int[][] g = [[0, 9, 6, 0, 0, 0], [0, 0, 3, 5, 0, 0], [0, 0, 0, 0, 8, 0], [0, 0, 0, 0, 0, 7], [0, 0, 0, 2, 0, 7], [0, 0, 0, 0, 0, 0]];
Console.WriteLine(string.Join(" ", Caminos(g, 0, 5)));

// @mostrar
static List<int> Caminos(int[][] cabe, int inicio, int fin)
{
    int[][] resto = [.. cabe.Select(fila => fila.ToArray())];
    List<int> pasan = [];
    while (true)
    {
        var viene = new int[cabe.Length]; // BFS: de dónde se llegó a cada nodo
        Array.Fill(viene, -1);
        viene[inicio] = inicio;
        var cola = new Queue<int>([inicio]);
        while (cola.TryDequeue(out int nodo))
        {
            for (int v = 0; v < cabe.Length; v++)
            {
                if (resto[nodo][v] == 0 || viene[v] >= 0) continue;
                viene[v] = nodo;
                cola.Enqueue(v);
            }
        }
        if (viene[fin] < 0) return pasan; // ya no hay camino con hueco
        int pasa = int.MaxValue;
        for (int v = fin; v != inicio; v = viene[v]) pasa = Math.Min(pasa, resto[viene[v]][v]); // el más estrecho
        for (int v = fin; v != inicio; v = viene[v])
        {
            resto[viene[v]][v] -= pasa;
            resto[v][viene[v]] += pasa; // se apunta la vuelta
        }
        pasan.Add(pasa);
    }
}
// @fin
