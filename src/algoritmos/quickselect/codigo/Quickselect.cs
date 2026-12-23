Console.WriteLine(KMenor([6, 2, 8, 1, 7, 3, 4], 3));
Console.WriteLine(KMenor([6, 2, 8, 1, 7, 3, 4], 6));

// @mostrar
static int Particion(int[] lista, int desde, int hasta)
{
    void Cambia(int a, int b) => (lista[a], lista[b]) = (lista[b], lista[a]);

    Cambia(desde + (hasta - desde) / 2, hasta); // el pivote, del medio al final
    int i = desde;
    for (int j = desde; j < hasta; j++)
    {
        if (lista[j] < lista[hasta]) Cambia(i++, j);
    }
    Cambia(i, hasta);
    return i;
}

static int KMenor(int[] lista, int k)
{
    int desde = 0, hasta = lista.Length - 1;
    while (true)
    {
        int p = Particion(lista, desde, hasta);
        if (p == k - 1) return lista[p];
        if (p < k - 1) desde = p + 1; // está a la derecha
        else hasta = p - 1; // está a la izquierda
    }
}
// @fin
