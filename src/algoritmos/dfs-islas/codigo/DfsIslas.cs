string[] m = ["##..#", "#...#", "..#..", "##.##"];
Console.WriteLine(Islas(m));

// @mostrar
static int Islas(string[] mapa)
{
    char[][] m = [.. mapa.Select(fila => fila.ToCharArray())]; // una copia que se puede cambiar
    void Inunda(int f, int c)
    {
        if (f < 0 || f >= m.Length || c < 0 || c >= m[f].Length || m[f][c] != '#') return;
        m[f][c] = '.';
        Inunda(f - 1, c);
        Inunda(f + 1, c);
        Inunda(f, c - 1);
        Inunda(f, c + 1);
    }
    int cuantas = 0;
    for (int f = 0; f < m.Length; f++)
    {
        for (int c = 0; c < m[f].Length; c++)
        {
            if (m[f][c] != '#') continue;
            cuantas++; // tierra nueva: otra isla
            Inunda(f, c);
        }
    }
    return cuantas;
}
// @fin
