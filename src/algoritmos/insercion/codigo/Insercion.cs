int[] lista = [5, 2, 4, 1, 3];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static void Ordenar(int[] lista)
{
    for (int i = 1; i < lista.Length; i++)
    {
        int valor = lista[i];
        int j = i;
        while (j > 0 && lista[j - 1] > valor)
        {
            lista[j] = lista[j - 1]; // el mayor se corre
            j--;
        }
        lista[j] = valor;
    }
}
// @fin
