int[][] g = [[2], [2, 3], [4], [4], [5], []];
Console.WriteLine(string.Join(" ", Orden(g)));

// @mostrar
static List<int> Orden(int[][] red)
{
    var vistos = new bool[red.Length];
    List<int> sale = [];
    void Baja(int nodo)
    {
        vistos[nodo] = true;
        foreach (int v in red[nodo])
        {
            if (!vistos[v]) Baja(v);
        }
        sale.Add(nodo); // al salir: todo lo que va después ya está
    }
    for (int n = 0; n < red.Length; n++)
    {
        if (!vistos[n]) Baja(n);
    }
    sale.Reverse(); // se da la vuelta una sola vez
    return sale;
}
// @fin
