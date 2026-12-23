int[] xs = [9, 7, 5, 3, 8, 2, 1];
Construir(xs);
Console.WriteLine(string.Join(" ", xs));

// @mostrar
static void Construir(int[] xs)
{
    // Las hojas ya cumplen: se empieza por el último padre
    for (int i = xs.Length / 2 - 1; i >= 0; i--) Hundir(xs, i);
}

static void Hundir(int[] xs, int i)
{
    int n = xs.Length;
    while (2 * i + 1 < n)
    {
        int h = 2 * i + 1;
        if (h + 1 < n && xs[h + 1] < xs[h]) h++;
        if (xs[i] <= xs[h]) break;
        (xs[i], xs[h]) = (xs[h], xs[i]);
        i = h;
    }
}
// @fin
