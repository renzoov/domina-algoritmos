int[][] g = [[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]];
Console.WriteLine(Viajante(g));

// @mostrar
static int Viajante(int[][] km)
{
    int n = km.Length, lejos = int.MaxValue / 2;
    var mejor = new int[1 << n, n]; // mejor[grupo, a]: visitar el grupo y acabar en a
    for (int g = 0; g < 1 << n; g++) for (int a = 0; a < n; a++) mejor[g, a] = lejos;
    mejor[1, 0] = 0; // el grupo {0}
    for (int grupo = 1; grupo < 1 << n; grupo++)
    {
        for (int a = 0; a < n; a++)
        {
            if (mejor[grupo, a] == lejos) continue;
            for (int b = 0; b < n; b++)
            {
                if ((grupo >> b & 1) == 1) continue; // b ya está en el grupo
                int nuevo = grupo | 1 << b;
                mejor[nuevo, b] = Math.Min(mejor[nuevo, b], mejor[grupo, a] + km[a][b]);
            }
        }
    }
    return Enumerable.Range(0, n).Min(a => mejor[(1 << n) - 1, a] + km[a][0]);
}
// @fin
