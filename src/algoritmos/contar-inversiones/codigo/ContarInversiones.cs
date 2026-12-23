Console.WriteLine(Contar([5, 2, 4, 1, 3]));
Console.WriteLine(Contar([1, 2, 3]));

// @mostrar
// Ordena la lista y devuelve cuántas inversiones tenía
static long Contar(int[] lista)
{
    if (lista.Length < 2) return 0;
    int medio = lista.Length / 2;
    int[] a = lista[..medio], b = lista[medio..];
    long total = Contar(a) + Contar(b);
    int i = 0, j = 0;
    for (int k = 0; k < lista.Length; k++)
    {
        if (j == b.Length || (i < a.Length && a[i] <= b[j])) lista[k] = a[i++];
        else
        {
            lista[k] = b[j++];
            total += a.Length - i; // adelanta a todos los que quedan en a
        }
    }
    return total;
}
// @fin
