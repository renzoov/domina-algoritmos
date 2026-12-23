Console.WriteLine(Jarras(3, 5, 4));
Console.WriteLine(Jarras(2, 4, 3));

// @mostrar
static int Jarras(int ca, int cb, int meta) // ca y cb: lo que cabe en cada una
{
    var dist = new Dictionary<(int, int), int> { [(0, 0)] = 0 };
    var cola = new Queue<(int, int)>([(0, 0)]);
    while (cola.Count > 0)
    {
        var (a, b) = cola.Dequeue();
        if (a == meta || b == meta) return dist[(a, b)];
        int x = Math.Min(a, cb - b), y = Math.Min(b, ca - a); // lo que se puede pasar
        (int, int)[] siguientes = [(ca, b), (a, cb), (0, b), (a, 0), (a - x, b + x), (a + y, b - y)];
        foreach (var s in siguientes)
        {
            if (dist.TryAdd(s, dist[(a, b)] + 1)) cola.Enqueue(s); // solo si es nuevo
        }
    }
    return -1;
}
// @fin
