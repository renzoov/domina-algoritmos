string[] m = ["..#..#", "#.#.#.", "####..", "..#.##", "#...#."];
Console.WriteLine(Romper(m));

// @mostrar
static int Romper(string[] mapa)
{
    int filas = mapa.Length, columnas = mapa[0].Length;
    var rotos = new Dictionary<(int, int), int> { [(0, 0)] = 0 };
    var cola = new LinkedList<(int, int)>([(0, 0)]); // se puede meter por los dos lados
    while (cola.First is { } primero)
    {
        var (f, c) = primero.Value;
        cola.RemoveFirst();
        (int, int)[] vecinas = [(f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1)];
        foreach (var (x, y) in vecinas)
        {
            if (x < 0 || x >= filas || y < 0 || y >= columnas) continue;
            int muro = mapa[x][y] == '#' ? 1 : 0, nuevo = rotos[(f, c)] + muro;
            if (nuevo >= rotos.GetValueOrDefault((x, y), int.MaxValue)) continue;
            rotos[(x, y)] = nuevo;
            if (muro == 1) cola.AddLast((x, y)); // cuesta 1: al final
            else cola.AddFirst((x, y)); // gratis: delante de todos
        }
    }
    return rotos[(filas - 1, columnas - 1)];
}
// @fin
