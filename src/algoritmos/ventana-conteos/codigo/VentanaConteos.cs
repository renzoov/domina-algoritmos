Console.WriteLine(TrozoCon("xaybzcab", "abc"));

// @mostrar
static string TrozoCon(string t, string letras)
{
    var debe = new Dictionary<char, int>(); // cuántas faltan; negativo: sobran
    foreach (char c in letras) debe[c] = debe.GetValueOrDefault(c) + 1;
    int faltan = letras.Length, izq = 0, desde = 0, largo = int.MaxValue;
    for (int der = 0; der < t.Length; der++)
    {
        int n = debe.GetValueOrDefault(t[der]);
        if (n > 0) faltan--; // esta hacía falta
        debe[t[der]] = n - 1;
        while (faltan == 0) // están todas
        {
            if (der - izq + 1 < largo) (desde, largo) = (izq, der - izq + 1);
            if (++debe[t[izq]] > 0) faltan++; // sale una, y vuelve a faltar
            izq++;
        }
    }
    return largo == int.MaxValue ? "" : t.Substring(desde, largo);
}
// @fin
