int[][] g = [[1, 2], [0, 2, 3], [0, 1, 3, 4], [1, 2, 4, 5], [2, 3, 5], [3, 4]];
Console.WriteLine(string.Join(" ", Vuelta(g)));

// @mostrar
static List<int> Vuelta(int[][] red)
{
    List<int> ruta = [0];
    bool Sigue()
    {
        int x = ruta[^1];
        if (ruta.Count == red.Length) return red[x].Contains(0); // ¿se puede volver al principio?
        foreach (int v in red[x])
        {
            if (ruta.Contains(v)) continue;
            ruta.Add(v); // se prueba
            if (Sigue()) return true;
            ruta.RemoveAt(ruta.Count - 1); // no era por ahí: se deshace
        }
        return false;
    }
    return Sigue() ? ruta : [];
}
// @fin
