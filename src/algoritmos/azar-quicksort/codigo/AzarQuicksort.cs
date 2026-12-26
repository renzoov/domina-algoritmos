var xs = Enumerable.Range(0, 1000).ToArray();
Console.WriteLine($"{Comparaciones(xs, false)} {Comparaciones(xs, true)}");

// @mostrar
static int Comparaciones(int[] lista, bool alAzar)
{
    var xs = lista.ToArray();
    long semilla = 2026;
    int cuenta = 0;
    var pendientes = new Stack<(int, int)>(); // una pila en vez de recursión: aquí se haría muy honda
    pendientes.Push((0, xs.Length - 1));
    while (pendientes.TryPop(out var tramo))
    {
        var (a, b) = tramo;
        if (a >= b) continue;
        if (alAzar)
        {
            semilla = semilla * 48271 % 2147483647;
            int j = a + (int)(semilla % (b - a + 1)); // cualquiera del tramo, al final
            (xs[j], xs[b]) = (xs[b], xs[j]);
        }
        int corte = a;
        for (int i = a; i < b; i++)
        {
            cuenta++;
            if (xs[i] >= xs[b]) continue;
            (xs[i], xs[corte]) = (xs[corte], xs[i]);
            corte++;
        }
        (xs[corte], xs[b]) = (xs[b], xs[corte]);
        pendientes.Push((a, corte - 1));
        pendientes.Push((corte + 1, b));
    }
    return cuenta;
}
// @fin
