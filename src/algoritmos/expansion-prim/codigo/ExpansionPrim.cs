(int, int)[][] g = [[(1, 6), (2, 5)], [(0, 6), (2, 2), (3, 7)], [(0, 5), (1, 2), (3, 8), (4, 9)], [(1, 7), (2, 8), (4, 3), (5, 4)], [(2, 9), (3, 3), (5, 1)], [(3, 4), (4, 1)]];
Console.WriteLine(string.Join(" ", Prim(g)));

// @mostrar
static List<int> Prim((int, int)[][] red)
{
    int n = red.Length;
    var cable = new int[n]; // el más barato que lo une con la zona
    var dentro = new bool[n];
    Array.Fill(cable, int.MaxValue);
    cable[0] = 0;
    List<int> elegidas = [];
    for (int vuelta = 0; vuelta < n; vuelta++)
    {
        int nodo = -1;
        for (int x = 0; x < n; x++)
        {
            if (!dentro[x] && (nodo < 0 || cable[x] < cable[nodo])) nodo = x;
        }
        dentro[nodo] = true; // entra en la zona
        if (nodo != 0) elegidas.Add(cable[nodo]);
        foreach (var (v, precio) in red[nodo])
        {
            if (!dentro[v]) cable[v] = Math.Min(cable[v], precio); // solo el precio, sin sumar
        }
    }
    return elegidas;
}
// @fin
