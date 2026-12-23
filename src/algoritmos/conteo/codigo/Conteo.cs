int[] lista = [3, 0, 2, 3, 0, 5];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] Ordenar(int[] lista)
{
    int[] veces = new int[lista.Max() + 1]; // una casilla por valor
    foreach (int x in lista) veces[x]++;
    int[] sale = new int[lista.Length];
    int k = 0;
    for (int valor = 0; valor < veces.Length; valor++)
    {
        for (int i = 0; i < veces[valor]; i++) sale[k++] = valor;
    }
    return sale;
}
// @fin
