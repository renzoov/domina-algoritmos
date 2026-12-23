int[] ls = [10, 20, 5, 30, 6];
Console.WriteLine(MenosCuentas(ls));

// @mostrar
static long MenosCuentas(int[] lados) // la matriz i mide lados[i] × lados[i + 1]
{
    int n = lados.Length - 1;
    var d = new long[n, n]; // d[i, j]: multiplicar de la i a la j
    for (int largo = 2; largo <= n; largo++) // primero los tramos cortos
    {
        for (int i = 0; i + largo <= n; i++)
        {
            int j = i + largo - 1;
            d[i, j] = long.MaxValue;
            for (int k = i; k < j; k++) // k: dónde va la última multiplicación
            {
                long cuentas = d[i, k] + d[k + 1, j] + (long)lados[i] * lados[k + 1] * lados[j + 1];
                d[i, j] = Math.Min(d[i, j], cuentas);
            }
        }
    }
    return d[0, n - 1];
}
// @fin
