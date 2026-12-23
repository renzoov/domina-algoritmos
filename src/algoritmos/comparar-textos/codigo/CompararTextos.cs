Console.WriteLine($"{Comparar("casa", "casco")} {Comparar("soldado", "sol")} {Comparar("luz", "luz")} {Comparar("10", "9")}");

// @mostrar
static int Comparar(string a, string b)
{
    int corto = Math.Min(a.Length, b.Length);
    for (int i = 0; i < corto; i++)
    {
        if (a[i] != b[i]) return a[i] < b[i] ? -1 : 1;
    }
    if (a.Length == b.Length) return 0;
    return a.Length < b.Length ? -1 : 1;
}
// @fin
