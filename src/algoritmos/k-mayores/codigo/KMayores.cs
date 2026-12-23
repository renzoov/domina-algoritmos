Console.WriteLine(string.Join(" ", KMayores([5, 2, 9, 4, 7, 1, 8], 3)));

// @mostrar
static int[] KMayores(int[] xs, int k)
{
    int[] m = xs[..k]; // los k primeros, en un montículo de mínimos
    for (int i = k / 2 - 1; i >= 0; i--) Hundir(m, i);
    foreach (int x in xs[k..])
    {
        if (x <= m[0]) continue;
        m[0] = x; // gana al peor de los elegidos
        Hundir(m, 0);
    }
    return m;
}

static void Hundir(int[] m, int i)
{
    while (2 * i + 1 < m.Length)
    {
        int h = 2 * i + 1;
        if (h + 1 < m.Length && m[h + 1] < m[h]) h++;
        if (m[i] <= m[h]) break;
        (m[i], m[h]) = (m[h], m[i]);
        i = h;
    }
}
// @fin
