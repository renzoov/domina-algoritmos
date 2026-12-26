Console.WriteLine(MejorSuma([2, 1, 5, 1, 3, 2], 3));

// @mostrar
static int MejorSuma(int[] xs, int k)
{
    int suma = xs[..k].Sum(); // la primera ventana, entera
    int mejor = suma;
    for (int i = k; i < xs.Length; i++)
    {
        suma += xs[i] - xs[i - k]; // entra uno y sale otro
        mejor = Math.Max(mejor, suma);
    }
    return mejor;
}
// @fin
