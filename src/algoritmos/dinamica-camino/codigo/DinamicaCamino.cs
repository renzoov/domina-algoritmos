int[][] t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];
Console.WriteLine(Camino(t));

// @mostrar
static string Camino(int[][] precio)
{
    int[][] d = [.. precio.Select(fila => fila.ToArray())]; // 1. la tabla, como siempre
    int Lee(int y, int x) => y < 0 || x < 0 ? int.MaxValue : d[y][x];
    for (int y = 0; y < d.Length; y++)
        for (int x = 0; x < d[0].Length; x++)
            if (y + x > 0) d[y][x] += Math.Min(Lee(y - 1, x), Lee(y, x - 1));

    int f = d.Length - 1, c = d[0].Length - 1; // 2. desde el final, hacia atrás
    string pasos = "";
    while (f + c > 0)
    {
        bool deArriba = Lee(f - 1, c) <= Lee(f, c - 1);
        pasos = (deArriba ? "A" : "D") + pasos;
        if (deArriba) f--;
        else c--;
    }
    return pasos;
}
// @fin
