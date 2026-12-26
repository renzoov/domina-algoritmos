Console.WriteLine(string.Join(" ", MenosUno([2, 3, 4, 5])));

// @mostrar
static int[] MenosUno(int[] xs)
{
    var sale = new int[xs.Length];
    int antes = 1, despues = 1;
    for (int i = 0; i < xs.Length; i++)
    {
        sale[i] = antes; // producto de los de su izquierda
        antes *= xs[i];
    }
    for (int i = xs.Length - 1; i >= 0; i--)
    {
        sale[i] *= despues; // por el de los de su derecha
        despues *= xs[i];
    }
    return sale;
}
// @fin
