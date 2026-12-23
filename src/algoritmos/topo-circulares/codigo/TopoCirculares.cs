int[][] g = [[2], [2, 3], [4], [2], [3, 5], []];
Console.WriteLine(string.Join(" ", Ciclo(g)));

// @mostrar
static List<int> Ciclo(int[][] red)
{
    List<int> enMarcha = []; // el camino actual
    var terminados = new HashSet<int>();
    List<int> Baja(int nodo)
    {
        enMarcha.Add(nodo);
        foreach (int v in red[nodo])
        {
            int donde = enMarcha.IndexOf(v);
            if (donde >= 0) return enMarcha[donde..]; // el ciclo: desde v hasta aquí
            if (terminados.Contains(v)) continue;
            var c = Baja(v);
            if (c.Count > 0) return c;
        }
        enMarcha.RemoveAt(enMarcha.Count - 1);
        terminados.Add(nodo);
        return [];
    }
    for (int n = 0; n < red.Length; n++)
    {
        if (terminados.Contains(n)) continue;
        var c = Baja(n);
        if (c.Count > 0) return c;
    }
    return []; // no hay ninguno
}
// @fin
