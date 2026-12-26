Console.WriteLine(Seguidos([8, 3, 20, 5, 4, 6]));

// @mostrar
static int Seguidos(List<int> xs)
{
    var hay = xs.ToHashSet(); // mirar si está: O(1)
    int mejor = 0;
    foreach (int x in hay)
    {
        if (hay.Contains(x - 1)) continue; // no es un comienzo: ya se contará desde antes
        int largo = 1;
        while (hay.Contains(x + largo)) largo++;
        mejor = Math.Max(mejor, largo);
    }
    return mejor;
}
// @fin
