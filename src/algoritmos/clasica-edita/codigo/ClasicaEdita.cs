Console.WriteLine(Cambios("CASA", "CALLE"));
Console.WriteLine(Cambios("PATO", "GATOS"));

// @mostrar
static int Cambios(string a, string b)
{
    var t = new int[a.Length + 1, b.Length + 1];
    for (int f = 0; f <= a.Length; f++)
    {
        for (int c = 0; c <= b.Length; c++)
        {
            if (f == 0 || c == 0) t[f, c] = f + c; // los bordes: todo borrar o añadir
            else if (a[f - 1] == b[c - 1]) t[f, c] = t[f - 1, c - 1]; // iguales: gratis
            else t[f, c] = 1 + Math.Min(t[f - 1, c - 1], Math.Min(t[f - 1, c], t[f, c - 1])); // cambiar, borrar o añadir
        }
    }
    return t[a.Length, b.Length];
}
// @fin
