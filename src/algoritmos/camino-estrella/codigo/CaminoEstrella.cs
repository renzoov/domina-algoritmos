string[] m = ["..#...", ".#..#.", "...#..", ".#.#..", "...#.."];
Console.WriteLine(Pasos(m));

// @mostrar
static int Pasos(string[] mapa)
{
    int filas = mapa.Length, columnas = mapa[0].Length;
    int Pista(int f, int c) => (filas - 1 - f) + (columnas - 1 - c); // lo que faltaría sin muros
    var dados = new Dictionary<(int, int), int> { [(0, 0)] = 0 }; // pasos hasta cada casilla
    var monticulo = new PriorityQueue<(int, int), int>(); // prioridad: dados + pista
    monticulo.Enqueue((0, 0), Pista(0, 0));
    while (monticulo.TryDequeue(out var casilla, out int total))
    {
        var (f, c) = casilla;
        int d = dados[casilla];
        if (f == filas - 1 && c == columnas - 1) return d;
        if (total > d + Pista(f, c)) continue; // pareja vieja
        (int, int)[] vecinas = [(f - 1, c), (f + 1, c), (f, c - 1), (f, c + 1)];
        foreach (var (x, y) in vecinas)
        {
            if (x < 0 || x >= filas || y < 0 || y >= columnas || mapa[x][y] == '#') continue;
            if (d + 1 >= dados.GetValueOrDefault((x, y), int.MaxValue)) continue;
            dados[(x, y)] = d + 1;
            monticulo.Enqueue((x, y), d + 1 + Pista(x, y));
        }
    }
    return -1;
}
// @fin
