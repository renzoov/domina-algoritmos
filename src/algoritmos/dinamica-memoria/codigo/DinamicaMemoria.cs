Console.WriteLine(Fib(6));
Console.WriteLine(Fib(50));

// @mostrar
static long Fib(int n)
{
    var apuntado = new long?[n + 1];
    long Calcula(int k)
    {
        if (k < 2) return k;
        apuntado[k] ??= Calcula(k - 1) + Calcula(k - 2); // solo calcula la primera vez
        return apuntado[k]!.Value; // las demás, se lee
    }
    return Calcula(n);
}
// @fin
