foreach (bool justa in new[] { false, true })
{
    var veces = new SortedDictionary<string, int>();
    Reparto([1, 2, 3], justa, 0, veces);
    Console.WriteLine(string.Join(" ", veces.Values));
}

// @mostrar
static void Reparto(int[] xs, bool justa, int i, SortedDictionary<string, int> veces)
{
    if (i == xs.Length) // veces: cada orden y cuántas suertes llevan a él
    {
        string orden = string.Concat(xs);
        veces[orden] = veces.GetValueOrDefault(orden) + 1;
        return;
    }
    for (int j = justa ? i : 0; j < xs.Length; j++) // la justa solo elige entre los que quedan
    {
        (xs[i], xs[j]) = (xs[j], xs[i]);
        Reparto(xs, justa, i + 1, veces); // todas las suertes, no una al azar
        (xs[i], xs[j]) = (xs[j], xs[i]); // deshace
    }
}
// @fin
