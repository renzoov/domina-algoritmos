// Cada línea de la entrada trae un número
while (Console.ReadLine() is { } linea)
{
    if (!string.IsNullOrWhiteSpace(linea)) Console.WriteLine(Factorial(int.Parse(linea)));
}

// @mostrar
static long Factorial(int n)
{
    if (n == 0)
        return 1;
    return n * Factorial(n - 1);
}
// @fin
