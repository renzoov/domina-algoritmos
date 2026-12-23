int[] lista = [42, 7, 58, 31, 49, 12, 85, 37];
lista = Ordenar(lista);
Console.WriteLine(string.Join(" ", lista));

// @mostrar
static int[] Ordenar(int[] lista)
{
    int n = lista.Length, tope = 100;
    var cubetas = new List<int>[n];
    for (int i = 0; i < n; i++) cubetas[i] = [];
    foreach (int x in lista) cubetas[x * n / tope].Add(x); // de 0 a n - 1
    List<int> sale = [];
    foreach (var c in cubetas)
    {
        c.Sort(); // son muy pocos
        sale.AddRange(c);
    }
    return [.. sale];
}
// @fin
