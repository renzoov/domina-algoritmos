Console.WriteLine(Compara(2026));

// @mostrar
static int Lento(int[] xs) // prueba todos los trozos: seguro que acierta
{
    int mejor = int.MinValue;
    for (int i = 0; i < xs.Length; i++)
        for (int j = i, suma = 0; j < xs.Length; j++) mejor = Math.Max(mejor, suma += xs[j]);
    return mejor;
}

static int Rapido(int[] xs) // el que quieres enviar
{
    int mejor = 0, actual = 0;
    foreach (int x in xs)
    {
        actual = Math.Max(actual + x, 0);
        mejor = Math.Max(mejor, actual);
    }
    return mejor;
}

static string Compara(long s)
{
    for (int n = 1; n <= 6; n++) // primero, casos diminutos
        for (int vez = 0; vez < 100; vez++)
        {
            var xs = new int[n];
            for (int i = 0; i < n; i++) xs[i] = (int)((s = s * 48271 % 2147483647) % 7 - 3);
            if (Lento(xs) != Rapido(xs)) return $"[{string.Join(",", xs)}] {Lento(xs)} {Rapido(xs)}";
        }
    return "ninguno falla";
}
// @fin
