Console.WriteLine(string.Join(" ", Mezclar([2, 5, 8], [1, 4, 6, 9])));

// @mostrar
static int[] Mezclar(int[] a, int[] b)
{
    int[] sale = new int[a.Length + b.Length];
    int i = 0, j = 0, k = 0;
    while (i < a.Length && j < b.Length)
    {
        if (a[i] <= b[j]) sale[k++] = a[i++]; // en un empate, primero el de a
        else sale[k++] = b[j++];
    }
    while (i < a.Length) sale[k++] = a[i++]; // solo una de las dos tiene algo
    while (j < b.Length) sale[k++] = b[j++];
    return sale;
}
// @fin
