Console.WriteLine(MasAgua([3, 7, 2, 5, 4, 6, 1]));

// @mostrar
static int MasAgua(int[] paredes)
{
    int i = 0, j = paredes.Length - 1, mejor = 0;
    while (i < j)
    {
        int baja = Math.Min(paredes[i], paredes[j]); // el agua llega a la más baja
        mejor = Math.Max(mejor, baja * (j - i));
        if (paredes[i] < paredes[j]) i++; // la baja ya no puede dar más
        else j--;
    }
    return mejor;
}
// @fin
