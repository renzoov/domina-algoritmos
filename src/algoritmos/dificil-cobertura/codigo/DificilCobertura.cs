Console.WriteLine(string.Join(" ", Camaras([(0, 1), (0, 2), (0, 3), (3, 4), (3, 5), (5, 6)])));

// @mostrar
static SortedSet<int> Camaras((int, int)[] calles)
{
    var puestas = new SortedSet<int>();
    foreach (var (a, b) in calles)
    {
        if (puestas.Contains(a) || puestas.Contains(b)) continue; // ya está vigilada
        puestas.Add(a); // en las dos puntas
        puestas.Add(b);
    }
    return puestas;
}
// @fin
