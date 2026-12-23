int[] xs = [7, 5, 4, 2];
Console.WriteLine(string.Join(" ", Grupos(xs, 9)));

// @mostrar
static int[] Grupos(int[] numeros, int meta) // todos positivos
{
    int hallados = 0, nodos = 0;
    void Probar(int k, int suma, int resto)
    {
        nodos++;
        if (suma == meta)
        {
            hallados++;
            return;
        }
        if (suma > meta || suma + resto < meta) return; // se pasó, o ya no llega: se corta
        int x = numeros[k];
        Probar(k + 1, suma + x, resto - x); // con x
        Probar(k + 1, suma, resto - x); // sin x
    }
    Probar(0, 0, numeros.Sum());
    return [hallados, nodos];
}
// @fin
