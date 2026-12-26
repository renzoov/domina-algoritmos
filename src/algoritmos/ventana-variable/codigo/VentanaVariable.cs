Console.WriteLine(MasLargo([3, 1, 2, 1, 4, 1, 1], 7));

// @mostrar
static int MasLargo(int[] xs, int limite)
{
    int izq = 0, suma = 0, mejor = 0;
    for (int der = 0; der < xs.Length; der++)
    {
        suma += xs[der]; // entra uno por la derecha
        while (suma > limite) suma -= xs[izq++]; // mientras no valga, sale uno por la izquierda
        mejor = Math.Max(mejor, der - izq + 1); // aquí la ventana siempre vale
    }
    return mejor;
}
// @fin
