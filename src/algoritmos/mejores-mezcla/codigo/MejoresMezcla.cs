Console.WriteLine(string.Join(" ", Mezclar([[1, 4, 9], [2, 3, 8], [5, 6, 7]])));

// @mostrar
static List<int> Mezclar(int[][] listas)
{
    var cabezas = new PriorityQueue<(int Lista, int Pos), int>(); // la prioridad es el valor
    for (int l = 0; l < listas.Length; l++)
        if (listas[l].Length > 0) cabezas.Enqueue((l, 0), listas[l][0]);
    var sale = new List<int>();
    while (cabezas.TryDequeue(out var c, out int valor)) // la menor de todas
    {
        sale.Add(valor);
        int i = c.Pos + 1;
        if (i < listas[c.Lista].Length) // la sustituye la siguiente de su lista
            cabezas.Enqueue((c.Lista, i), listas[c.Lista][i]);
    }
    return sale;
}
// @fin
