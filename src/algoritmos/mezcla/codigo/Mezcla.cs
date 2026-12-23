int[] lista = [6, 3, 8, 1, 7, 2, 5, 4];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] Ordenar(int[] lista)
{
    if (lista.Length < 2) return lista; // uno solo ya está en orden
    int medio = lista.Length / 2;
    return Mezclar(Ordenar(lista[..medio]), Ordenar(lista[medio..]));
}

static int[] Mezclar(int[] a, int[] b)
{
    int[] sale = new int[a.Length + b.Length];
    int i = 0, j = 0;
    for (int k = 0; k < sale.Length; k++)
    {
        if (j == b.Length || (i < a.Length && a[i] <= b[j])) sale[k] = a[i++];
        else sale[k] = b[j++];
    }
    return sale;
}
// @fin
