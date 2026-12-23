int[] lista = [6, 2, 8, 4, 7, 3, 1];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int Particion(Span<int> lista)
{
    int pivote = lista[(lista.Length - 1) / 2];
    int i = 0, j = lista.Length - 1;
    while (true)
    {
        while (lista[i] < pivote) i++;
        while (lista[j] > pivote) j--;
        if (i >= j) return j; // el corte va después de j
        (lista[i], lista[j]) = (lista[j], lista[i]);
        i++;
        j--;
    }
}

static void Ordenar(Span<int> lista)
{
    if (lista.Length < 2) return;
    int corte = Particion(lista) + 1;
    Ordenar(lista[..corte]);
    Ordenar(lista[corte..]);
}
// @fin
