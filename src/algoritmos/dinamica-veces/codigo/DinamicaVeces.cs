Console.WriteLine(string.Join(" ", Veces(6)));

// @mostrar
static int[] Veces(int n)
{
    var cuenta = new int[n + 1];
    long Fib(int k) // fib tal como se define, sin memoria
    {
        cuenta[k]++;
        return k < 2 ? k : Fib(k - 1) + Fib(k - 2);
    }
    Fib(n);
    return cuenta;
}
// @fin
