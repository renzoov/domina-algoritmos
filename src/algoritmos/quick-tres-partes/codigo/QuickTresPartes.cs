int[] lista = [4, 1, 4, 7, 4, 2, 6];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static void Ordenar(Span<int> lista)
{
    if (lista.Length < 2) return;
    int pivote = lista[lista.Length / 2];
    int a = 0, i = 0, b = lista.Length - 1;
    while (i <= b)
    {
        if (lista[i] < pivote)
        {
            (lista[a], lista[i]) = (lista[i], lista[a]);
            a++;
            i++;
        }
        else if (lista[i] > pivote)
        {
            (lista[b], lista[i]) = (lista[i], lista[b]);
            b--; // i no avanza: falta mirarlo
        }
        else i++;
    }
    Ordenar(lista[..a]);
    Ordenar(lista[(b + 1)..]); // los iguales no se tocan
}
// @fin
