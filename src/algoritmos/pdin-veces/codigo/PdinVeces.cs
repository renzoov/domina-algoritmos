Console.WriteLine(Formas("casasa", "casa"));

// @mostrar
static long Formas(string a, string b)
{
    var t = new long[a.Length + 1, b.Length + 1]; // t[f, c]: c letras de b en f de a
    t[0, 0] = 1;
    for (int f = 1; f <= a.Length; f++)
    {
        t[f, 0] = 1; // el texto vacío: tachándolo todo
        for (int c = 1; c <= b.Length; c++)
        {
            t[f, c] = t[f - 1, c]; // se tacha la última letra de a
            if (a[f - 1] == b[c - 1]) t[f, c] += t[f - 1, c - 1]; // o se usa
        }
    }
    return t[a.Length, b.Length];
}
// @fin
