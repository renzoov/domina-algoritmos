int[][] km = [[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]];
Console.WriteLine(string.Join(" ", Vuelta(km)));

// @mostrar
static List<int> Vuelta(int[][] km)
{
    int n = km.Length, todas = (1 << n) - 1; // todos los bits encendidos
    int[,] d = new int[todas + 1, n], antes = new int[todas + 1, n]; // d[grupo, a]: acabando en a
    for (int g = 0; g <= todas; g++) for (int a = 0; a < n; a++) d[g, a] = int.MaxValue / 2;
    d[1, 0] = 0; // solo la 0
    for (int g = 1; g <= todas; g++)
    {
        for (int a = 0; a < n; a++)
        {
            for (int b = 1; b < n; b++)
            {
                if ((g >> b & 1) == 1) continue; // b ya está en el grupo
                int nuevo = g | 1 << b, total = d[g, a] + km[a][b];
                if (total >= d[nuevo, b]) continue;
                d[nuevo, b] = total;
                antes[nuevo, b] = a; // de qué ciudad se vino
            }
        }
    }
    int fin = Enumerable.Range(1, n - 1).MinBy(c => d[todas, c] + km[c][0]); // la última antes de volver
    List<int> ruta = [0];
    for (int g = todas; g > 1;) // se deshace el camino
    {
        ruta.Insert(0, fin);
        (g, fin) = (g ^ 1 << fin, antes[g, fin]);
    }
    return [0, .. ruta];
}
// @fin
