Console.WriteLine(string.Join(" ", Cuadrados([-7, -2, 0, 3, 5])));

// @mostrar
static int[] Cuadrados(int[] xs)
{
    var sale = new int[xs.Length];
    int i = 0, j = xs.Length - 1;
    for (int k = xs.Length - 1; k >= 0; k--) // se llena desde el final
    {
        int x = Math.Abs(xs[i]) > Math.Abs(xs[j]) ? xs[i++] : xs[j--]; // el mayor está en una de las puntas
        sale[k] = x * x;
    }
    return sale;
}
// @fin
