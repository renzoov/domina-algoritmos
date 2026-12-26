Console.WriteLine(MasCorto([1, 4, 2, 5, 1, 3], 7));
Console.WriteLine(MasCorto([1, 4, 2, 5, 1, 3], 100));

// @mostrar
static int MasCorto(int[] xs, int meta)
{
    int izq = 0, suma = 0, mejor = int.MaxValue; // aún no hay ninguno
    for (int der = 0; der < xs.Length; der++)
    {
        suma += xs[der];
        while (suma >= meta) // mientras valga…
        {
            mejor = Math.Min(mejor, der - izq + 1); // …se apunta…
            suma -= xs[izq++]; // …y se intenta más corto
        }
    }
    return mejor == int.MaxValue ? 0 : mejor;
}
// @fin
