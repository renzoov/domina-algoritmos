int[][] g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
Console.WriteLine(string.Join(" ", Puentes(g)));

// @mostrar
static List<string> Puentes(int[][] red)
{
    int[] entra = new int[red.Length], bajo = new int[red.Length];
    List<string> encontrados = [];
    int reloj = 0;
    void Baja(int x, int padre)
    {
        entra[x] = bajo[x] = ++reloj;
        foreach (int v in red[x])
        {
            if (v == padre) continue; // la arista por la que se llegó
            if (entra[v] != 0)
            {
                bajo[x] = Math.Min(bajo[x], entra[v]); // otro camino hacia arriba
                continue;
            }
            Baja(v, x);
            bajo[x] = Math.Min(bajo[x], bajo[v]);
            if (bajo[v] > entra[x]) encontrados.Add($"{x}-{v}"); // no se sube ni hasta x
        }
    }
    for (int x = 0; x < red.Length; x++) if (entra[x] == 0) Baja(x, -1);
    return encontrados;
}
// @fin
