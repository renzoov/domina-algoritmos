int[] xs = [14, 23, 8, 31, 17, 42, 5, 29];
var (grupo, probados) = Busca(xs, 130);
Console.WriteLine(string.Join(" ", grupo!.Select(i => xs[i])));
Console.WriteLine(probados);
Console.WriteLine(Comprueba(xs, grupo!, 130) ? "si" : "no");

// @mostrar
static bool Comprueba(int[] numeros, int[] grupo, int objetivo) => // rápido: una pasada
    grupo.Sum(i => numeros[i]) == objetivo;

static (int[]? Grupo, int Probados) Busca(int[] numeros, int objetivo) // lento: hasta 2^n grupos
{
    int total = 1 << numeros.Length;
    for (int m = 0; m < total; m++) // cada número en binario es un grupo
    {
        var grupo = Enumerable.Range(0, numeros.Length).Where(i => (m >> i & 1) == 1).ToArray();
        if (Comprueba(numeros, grupo, objetivo)) return (grupo, m + 1);
    }
    return (null, total);
}
// @fin
