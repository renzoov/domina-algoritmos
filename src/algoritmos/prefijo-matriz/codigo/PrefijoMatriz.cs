var p = Prefijos(new[,] { { 3, 1, 4, 2 }, { 1, 5, 9, 2 }, { 6, 5, 3, 5 } });
Console.WriteLine(Rectangulo(p, 1, 1, 2, 2));

// @mostrar
static int[,] Prefijos(int[,] m)
{
    var p = new int[m.GetLength(0) + 1, m.GetLength(1) + 1]; // una fila y una columna de ceros
    for (int f = 0; f < m.GetLength(0); f++)
        for (int c = 0; c < m.GetLength(1); c++)
            p[f + 1, c + 1] = m[f, c] + p[f, c + 1] + p[f + 1, c] - p[f, c];
    return p;
}

static int Rectangulo(int[,] p, int f1, int c1, int f2, int c2) => // con los extremos dentro
    p[f2 + 1, c2 + 1] - p[f1, c2 + 1] - p[f2 + 1, c1] + p[f1, c1];
// @fin
