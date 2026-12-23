int[][] p = [[2, 3], [5, 14], [8, 7], [13, 12], [18, 4], [22, 10], [25, 11], [29, 3], [33, 14], [38, 6]];
Console.WriteLine(Cercanos(p));

// @mostrar
static int Cercanos(int[][] puntos) // vienen ordenados por x
{
    int n = puntos.Length;
    if (n < 2) return int.MaxValue;
    int linea = puntos[n / 2][0];
    int mejor = Math.Min(Cercanos(puntos[..(n / 2)]), Cercanos(puntos[(n / 2)..]));
    int[][] franja = [.. puntos.Where(p => (p[0] - linea) * (p[0] - linea) < mejor).OrderBy(p => p[1])];
    for (int i = 0; i < franja.Length; i++)
    {
        for (int j = i + 1; j < franja.Length; j++)
        {
            int dx = franja[i][0] - franja[j][0], dy = franja[i][1] - franja[j][1];
            if (dy * dy >= mejor) break; // los siguientes están aún más lejos
            mejor = Math.Min(mejor, dx * dx + dy * dy);
        }
    }
    return mejor;
}
// @fin
