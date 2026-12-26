Console.WriteLine(PorFrecuencia("banana"));

// @mostrar
static string PorFrecuencia(string texto)
{
    var veces = new Dictionary<char, int>();
    foreach (char c in texto) veces[c] = veces.GetValueOrDefault(c) + 1; // la primera vez, desde 0
    var pares = veces.OrderByDescending(p => p.Value).ThenBy(p => p.Key); // más veces primero; si empatan, por letra
    return string.Join(" ", pares.Select(p => $"{p.Key}{p.Value}"));
}
// @fin
