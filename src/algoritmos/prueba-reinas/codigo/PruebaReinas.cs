Console.WriteLine(string.Join(" ", Reinas(4)));
Console.WriteLine(string.Join(" ", Reinas(8)));

// @mostrar
static List<int> Reinas(int n)
{
    List<int> columnas = []; // columnas[f] = dónde está la reina de la fila f
    bool Libre(int c)
    {
        int f = columnas.Count;
        return columnas.Index().All(r => r.Item != c && Math.Abs(r.Item - c) != f - r.Index);
    }
    bool Poner()
    {
        if (columnas.Count == n) return true; // todas puestas
        for (int c = 0; c < n; c++)
        {
            if (!Libre(c)) continue;
            columnas.Add(c); // elegir
            if (Poner()) return true; // seguir
            columnas.RemoveAt(columnas.Count - 1); // deshacer
        }
        return false; // en esta fila no cabe
    }
    Poner();
    return columnas;
}
// @fin
