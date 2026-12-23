int[][] g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
Console.WriteLine(string.Join(" ", Puntos(g)));

// @mostrar
static SortedSet<int> Puntos(int[][] red)
{
    int[] entra = new int[red.Length], bajo = new int[red.Length];
    var criticos = new SortedSet<int>();
    int reloj = 0;
    void Baja(int x, int padre)
    {
        entra[x] = bajo[x] = ++reloj;
        int hijos = 0;
        foreach (int v in red[x])
        {
            if (entra[v] != 0)
            {
                bajo[x] = Math.Min(bajo[x], entra[v]);
                continue;
            }
            hijos++;
            Baja(v, x);
            bajo[x] = Math.Min(bajo[x], bajo[v]);
            if (padre != -1 && bajo[v] >= entra[x]) criticos.Add(x); // v no puede saltarse a x
        }
        if (padre == -1 && hijos > 1) criticos.Add(x); // la raíz une varias ramas
    }
    for (int x = 0; x < red.Length; x++) if (entra[x] == 0) Baja(x, -1);
    return criticos;
}
// @fin
