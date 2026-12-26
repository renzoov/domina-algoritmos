Console.WriteLine(Seguidos([8, 3, 20, 5, 4, 6]));

// @mostrar
static int Seguidos(List<int> xs)
{
    int mejor = 0;
    foreach (int x in xs) // cada número puede ser el comienzo
    {
        int largo = 1;
        while (xs.Contains(x + largo)) largo++; // ¡esto recorre la lista entera!
        mejor = Math.Max(mejor, largo);
    }
    return mejor;
}
// @fin
