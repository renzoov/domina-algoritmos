int[] lista = [6, 3, 8, 1, 7];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] Ordenar(int[] lista)
{
    int n = lista.Length;
    int[] origen = [.. lista], destino = new int[n];
    for (int tam = 1; tam < n; tam *= 2)
    {
        for (int desde = 0; desde < n; desde += 2 * tam)
        {
            int medio = Math.Min(desde + tam, n), fin = Math.Min(desde + 2 * tam, n);
            int i = desde, j = medio;
            for (int k = desde; k < fin; k++)
            {
                if (j == fin || (i < medio && origen[i] <= origen[j])) destino[k] = origen[i++];
                else destino[k] = origen[j++];
            }
        }
        (origen, destino) = (destino, origen); // cambian de papel
    }
    return origen;
}
// @fin
