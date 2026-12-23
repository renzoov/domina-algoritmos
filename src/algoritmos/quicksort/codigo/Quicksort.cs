int[] lista = [6, 2, 8, 1, 7, 3, 4];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] Ordenar(int[] lista)
{
    if (lista.Length < 2) return lista;
    int[] resto = lista[..^1];
    int pivote = lista[^1];
    int[] menores = [.. resto.Where(x => x < pivote)];
    int[] mayores = [.. resto.Where(x => x >= pivote)];
    return [.. Ordenar(menores), pivote, .. Ordenar(mayores)];
}
// @fin
