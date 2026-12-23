int[] lista = [6, 2, 8, 1, 7, 3, 4];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
// Un Span es una vista de un trozo del arreglo: no copia nada
static int Particion(Span<int> lista)
{
    int pivote = lista[^1];
    int i = 0; // aquí irá el próximo menor
    for (int j = 0; j < lista.Length - 1; j++)
    {
        if (lista[j] < pivote)
        {
            (lista[i], lista[j]) = (lista[j], lista[i]);
            i++;
        }
    }
    (lista[i], lista[^1]) = (lista[^1], lista[i]);
    return i; // el sitio del pivote
}

static void Ordenar(Span<int> lista)
{
    if (lista.Length < 2) return;
    int p = Particion(lista);
    Ordenar(lista[..p]);
    Ordenar(lista[(p + 1)..]);
}
// @fin
