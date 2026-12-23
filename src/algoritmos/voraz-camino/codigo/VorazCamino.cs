int[] xs = [5, 9, 4, 1, 2, 3, 20];
Console.WriteLine(Voraz(xs));
Console.WriteLine(Mejor(xs, 0));

// @mostrar
static int Voraz(int[] monte) // los hijos de i son 2i + 1 y 2i + 2
{
    int i = 0, total = monte[0];
    while (2 * i + 2 < monte.Length)
    {
        int izq = 2 * i + 1, der = 2 * i + 2;
        i = monte[izq] >= monte[der] ? izq : der; // el mayor de los dos que ve
        total += monte[i];
    }
    return total;
}

static int Mejor(int[] monte, int i) // prueba los dos lados hasta el final
{
    if (i >= monte.Length) return 0;
    return monte[i] + Math.Max(Mejor(monte, 2 * i + 1), Mejor(monte, 2 * i + 2));
}
// @fin
