int[] lista = [5, 2, 4, 1, 3];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static void Ordenar(int[] lista)
{
    for (int fin = lista.Length - 1; fin > 0; fin--)
    {
        bool cambios = false;
        for (int i = 0; i < fin; i++)
        {
            if (lista[i] > lista[i + 1])
            {
                (lista[i], lista[i + 1]) = (lista[i + 1], lista[i]);
                cambios = true;
            }
        }
        if (!cambios) return; // una pasada limpia: ya está
    }
}
// @fin
