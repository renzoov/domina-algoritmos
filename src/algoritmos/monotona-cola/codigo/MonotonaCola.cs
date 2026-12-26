Console.WriteLine(string.Join(" ", Maximos([4, 2, 1, 5, 3, 2, 1], 3)));

// @mostrar
static List<int> Maximos(int[] xs, int k)
{
    var cola = new LinkedList<int>(); // posiciones, de mayor a menor valor
    var sale = new List<int>();
    for (int i = 0; i < xs.Length; i++)
    {
        while (cola.Last is { } ultimo && xs[ultimo.Value] <= xs[i]) cola.RemoveLast(); // nunca más será el mayor
        cola.AddLast(i);
        if (cola.First!.Value == i - k) cola.RemoveFirst(); // el mayor ha salido de la ventana
        if (i >= k - 1) sale.Add(xs[cola.First!.Value]); // el mayor está siempre delante
    }
    return sale;
}
// @fin
