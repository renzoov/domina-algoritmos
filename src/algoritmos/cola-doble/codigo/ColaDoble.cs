Console.WriteLine(string.Join(" ", Girar([1, 2, 3, 4, 5], 2)));
Console.WriteLine(string.Join(" ", Girar([1, 2, 3, 4, 5], -1)));

// @mostrar
static LinkedList<int> Girar(int[] valores, int k)
{
    var cola = new LinkedList<int>(valores);
    for (int i = 0; i < Math.Abs(k); i++)
    {
        if (k > 0) // del final al principio
        {
            int x = cola.Last!.Value;
            cola.RemoveLast();
            cola.AddFirst(x);
        }
        else // del principio al final
        {
            int x = cola.First!.Value;
            cola.RemoveFirst();
            cola.AddLast(x);
        }
    }
    return cola;
}
// @fin
