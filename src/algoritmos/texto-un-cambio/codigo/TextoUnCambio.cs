foreach (var (a, b) in new[] { ("casa", "caza"), ("sol", "sola"), ("gato", "pata"), ("luz", "luz") })
    Console.WriteLine(UnCambio(a, b) ? "si" : "no");

// @mostrar
static bool UnCambio(string a, string b)
{
    if (a.Length > b.Length) (a, b) = (b, a); // a es la corta, o miden igual
    if (b.Length - a.Length > 1) return false;
    for (int i = 0; i < a.Length; i++)
    {
        if (a[i] == b[i]) continue;
        if (a.Length == b.Length) return a[(i + 1)..] == b[(i + 1)..]; // se cambia la letra
        return a[i..] == b[(i + 1)..]; // sobra una en la larga
    }
    return true; // iguales, o sobra la última
}
// @fin
