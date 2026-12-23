int[][] g = [[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]];
Console.WriteLine(string.Join(" ", Grupos(g)));

// @mostrar
static int[] Grupos(int[][] red)
{
    int n = red.Length;
    var alReves = new List<int>[n];
    for (int x = 0; x < n; x++) alReves[x] = [];
    for (int a = 0; a < n; a++) foreach (int b in red[a]) alReves[b].Add(a);

    var vistos = new bool[n];
    List<int> sale = [];
    void Primera(int x) // apunta cada nodo al salir
    {
        vistos[x] = true;
        foreach (int v in red[x]) if (!vistos[v]) Primera(v);
        sale.Add(x);
    }
    for (int x = 0; x < n; x++) if (!vistos[x]) Primera(x);

    var grupo = new int[n];
    Array.Fill(grupo, -1);
    int k = 0;
    for (int i = n - 1; i >= 0; i--) // del último que salió al primero
    {
        if (grupo[sale[i]] != -1) continue;
        grupo[sale[i]] = k;
        var pila = new Stack<int>([sale[i]]);
        while (pila.Count > 0) // con las flechas al revés
        {
            foreach (int v in alReves[pila.Pop()])
            {
                if (grupo[v] != -1) continue;
                grupo[v] = k;
                pila.Push(v);
            }
        }
        k++;
    }
    return grupo;
}
// @fin
