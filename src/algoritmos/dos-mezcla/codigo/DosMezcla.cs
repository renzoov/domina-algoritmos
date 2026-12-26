int[] a = [1, 4, 7, 0, 0, 0];
Mezcla(a, 3, [2, 5, 6]);
Console.WriteLine(string.Join(" ", a));

// @mostrar
static void Mezcla(int[] a, int n, int[] b) // a tiene n datos, y detrás hueco para b
{
    int i = n - 1, j = b.Length - 1;
    for (int k = a.Length - 1; j >= 0; k--) // desde el final, mientras quede algo en b
    {
        a[k] = i >= 0 && a[i] > b[j] ? a[i--] : b[j--];
    }
}
// @fin
