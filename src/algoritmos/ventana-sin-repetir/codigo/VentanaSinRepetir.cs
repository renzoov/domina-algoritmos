Console.WriteLine(SinRepetir("casablanca"));

// @mostrar
static string SinRepetir(string t)
{
    var ultima = new Dictionary<char, int>(); // dónde salió cada letra por última vez
    int izq = 0, desde = 0, largo = 0;
    for (int der = 0; der < t.Length; der++)
    {
        int antes = ultima.GetValueOrDefault(t[der], -1);
        if (antes >= izq) izq = antes + 1; // ya está dentro: de un salto, justo detrás
        ultima[t[der]] = der;
        if (der - izq + 1 > largo) (desde, largo) = (izq, der - izq + 1);
    }
    return t.Substring(desde, largo);
}
// @fin
