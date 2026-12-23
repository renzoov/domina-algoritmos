Console.WriteLine(Comun("GASTO", "GATOS"));

// @mostrar
static int Comun(string a, string b)
{
    var t = new int[a.Length + 1, b.Length + 1]; // t[f, c]: f letras de a, c de b
    for (int f = 1; f <= a.Length; f++)
    {
        for (int c = 1; c <= b.Length; c++)
        {
            t[f, c] = a[f - 1] == b[c - 1]
                ? t[f - 1, c - 1] + 1 // la misma letra: se aprovecha
                : Math.Max(t[f - 1, c], t[f, c - 1]); // se descarta una u otra
        }
    }
    return t[a.Length, b.Length];
}
// @fin
