foreach (int meta in new[] { 10, 20 })
    Console.WriteLine(Pareja([1, 3, 4, 6, 8, 11], meta) is (int a, int b) ? $"{a} {b}" : "no");

// @mostrar
static (int, int)? Pareja(int[] xs, int meta)
{
    int i = 0, j = xs.Length - 1;
    while (i < j) // dos elementos distintos
    {
        int suma = xs[i] + xs[j];
        if (suma == meta) return (i, j);
        if (suma < meta) i++; // falta: el pequeño no sirve con nadie
        else j--; // sobra: el grande no sirve con nadie
    }
    return null;
}
// @fin
