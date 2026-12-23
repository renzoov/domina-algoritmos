int[] numeros = [7, 3, 8, 9, 2, 5];
Console.WriteLine(Buscar(numeros, 9));
Console.WriteLine(Buscar(numeros, 6));

// @mostrar
static int Buscar(int[] lista, int buscado)
{
    for (int i = 0; i < lista.Length; i++)
    {
        if (lista[i] == buscado) return i;
    }
    return -1;
}
// @fin
