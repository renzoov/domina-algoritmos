// Cada línea de la entrada trae dos números
while (Console.ReadLine() is { } linea)
{
    if (string.IsNullOrWhiteSpace(linea)) continue;
    int[] numeros = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries).Select(int.Parse).ToArray();
    Console.WriteLine(Mcd(numeros[0], numeros[1]));
}

// @mostrar
static int Mcd(int a, int b)
{
    while (b != 0)
        (a, b) = (b, a % b);
    return a;
}
// @fin
