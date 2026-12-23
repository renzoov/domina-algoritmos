int[][] g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
Console.WriteLine(string.Join(" ", Dfs(g, 0)));
Console.WriteLine(string.Join(" ", DfsPila(g, 0)));

// @mostrar
static List<int> Dfs(int[][] red, int inicio)
{
    List<int> orden = [];
    var vistos = new bool[red.Length];
    void Baja(int nodo)
    {
        vistos[nodo] = true;
        orden.Add(nodo);
        foreach (int v in red[nodo])
        {
            if (!vistos[v]) Baja(v); // hasta el fondo, antes de mirar el siguiente
        }
    }
    Baja(inicio);
    return orden;
}

static List<int> DfsPila(int[][] red, int inicio)
{
    List<int> orden = [];
    var vistos = new bool[red.Length];
    var pila = new Stack<int>([inicio]);
    while (pila.Count > 0)
    {
        int nodo = pila.Pop();
        if (vistos[nodo]) continue; // pudo entrar varias veces
        vistos[nodo] = true;
        orden.Add(nodo);
        for (int i = red[nodo].Length - 1; i >= 0; i--) // al revés: el primero queda arriba
        {
            if (!vistos[red[nodo][i]]) pila.Push(red[nodo][i]);
        }
    }
    return orden;
}
// @fin
