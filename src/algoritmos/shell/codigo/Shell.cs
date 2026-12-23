int[] lista = [8, 5, 3, 7, 1, 6, 2, 4];
Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static void Ordenar(int[] lista)
{
    int n = lista.Length;
    for (int salto = n / 2; salto > 0; salto /= 2)
    {
        for (int i = salto; i < n; i++)
        {
            int valor = lista[i];
            int j = i;
            while (j >= salto && lista[j - salto] > valor)
            {
                lista[j] = lista[j - salto];
                j -= salto;
            }
            lista[j] = valor;
        }
    }
}
// @fin
