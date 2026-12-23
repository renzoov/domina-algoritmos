int[] xs = [5, 9, 3, 7, 1, 8];
Heapsort(xs);
Console.WriteLine(string.Join(" ", xs));

// @mostrar
static void Heapsort(int[] xs)
{
    int n = xs.Length;
    for (int i = n / 2 - 1; i >= 0; i--) Hundir(xs, i, n); // montículo de máximos
    for (int fin = n - 1; fin > 0; fin--)
    {
        (xs[0], xs[fin]) = (xs[fin], xs[0]); // el mayor, a su sitio
        Hundir(xs, 0, fin); // solo hasta fin
    }
}

static void Hundir(int[] xs, int i, int n)
{
    while (2 * i + 1 < n)
    {
        int h = 2 * i + 1;
        if (h + 1 < n && xs[h + 1] > xs[h]) h++; // el mayor de los dos hijos
        if (xs[i] >= xs[h]) break;
        (xs[i], xs[h]) = (xs[h], xs[i]);
        i = h;
    }
}
// @fin
