int[] ps = [1, 5, 8, 9, 10, 17, 17, 20];
Console.WriteLine(string.Join(" ", Corta(ps)));

// @mostrar
static List<int> Corta(int[] precios) // precios[k]: lo que vale un trozo de k + 1 metros
{
    int n = precios.Length;
    int[] mejor = new int[n + 1], primero = new int[n + 1];
    for (int largo = 1; largo <= n; largo++)
    {
        for (int t = 1; t <= largo; t++)
        {
            int valor = precios[t - 1] + mejor[largo - t];
            if (valor <= mejor[largo]) continue;
            mejor[largo] = valor;
            primero[largo] = t; // se apunta el primer corte
        }
    }
    List<int> salida = [mejor[n]];
    for (int queda = n; queda > 0; queda -= primero[queda]) salida.Add(primero[queda]);
    return salida;
}
// @fin
