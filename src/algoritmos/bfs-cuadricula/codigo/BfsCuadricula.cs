string[] m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."];
Console.WriteLine(Pasos(m));

// @mostrar
static int Pasos(string[] mapa)
{
    int filas = mapa.Length, columnas = mapa[0].Length;
    var dist = new Dictionary<(int, int), int> { [(0, 0)] = 0 };
    var cola = new Queue<(int, int)>([(0, 0)]);
    while (cola.Count > 0)
    {
        var (f, c) = cola.Dequeue();
        (int, int)[] vecinas = [(f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1)];
        foreach (var (x, y) in vecinas)
        {
            bool dentro = x >= 0 && x < filas && y >= 0 && y < columnas;
            if (!dentro || mapa[x][y] == '#' || dist.ContainsKey((x, y))) continue;
            dist[(x, y)] = dist[(f, c)] + 1;
            cola.Enqueue((x, y));
        }
    }
    return dist.GetValueOrDefault((filas - 1, columnas - 1), -1);
}
// @fin
