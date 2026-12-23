int[] lista = [5, 2, 4, 1, 3];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static void Ordenar(int[] lista)
{
    int n = lista.Length;
    for (int i = 0; i < n - 1; i++)
    {
        int menor = i;
        for (int j = i + 1; j < n; j++)
        {
            if (lista[j] < lista[menor]) menor = j; // se guarda la posición
        }
        (lista[i], lista[menor]) = (lista[menor], lista[i]);
    }
}
// @fin
