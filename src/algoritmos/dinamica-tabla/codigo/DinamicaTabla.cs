Console.WriteLine(ConTabla(50));
Console.WriteLine(ConDos(50));

// @mostrar
static long ConTabla(int n) // para n de 1 en adelante
{
    var tabla = new long[n + 1];
    tabla[1] = 1;
    for (int i = 2; i <= n; i++) tabla[i] = tabla[i - 1] + tabla[i - 2];
    return tabla[n];
}

static long ConDos(int n)
{
    long a = 0, b = 1; // fib(0) y fib(1)
    for (int i = 0; i < n; i++) (a, b) = (b, a + b); // avanzan una casilla
    return a;
}
// @fin
