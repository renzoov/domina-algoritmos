Console.WriteLine(string.Join(" ", BuscaFallo()));

// @mostrar
static int Lenta(int[] xs) // la mayor suma de dos: prueba todas las parejas
{
    int mejor = int.MinValue;
    for (int i = 0; i < xs.Length; i++)
    {
        for (int j = 0; j < i; j++) mejor = Math.Max(mejor, xs[i] + xs[j]);
    }
    return mejor;
}

static int Rapida(int[] xs) // se queda con los dos mayores. Tiene un fallo
{
    int primero = 0, segundo = 0;
    foreach (int x in xs)
    {
        if (x > primero) (primero, segundo) = (x, primero);
        else if (x > segundo) segundo = x;
    }
    return primero + segundo;
}

static int[] BuscaFallo()
{
    for (int a = -1; a <= 2; a++) // todos los casos pequeños
    {
        for (int b = -1; b <= 2; b++)
        {
            int[][] casos = [[a, b], [a, b, 0], [a, b, 1]];
            foreach (var xs in casos) if (Lenta(xs) != Rapida(xs)) return xs;
        }
    }
    return [];
}
// @fin
