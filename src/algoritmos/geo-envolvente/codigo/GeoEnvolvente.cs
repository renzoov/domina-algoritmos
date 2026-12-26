var r = Envolvente([(0, 1), (1, 4), (2, 0), (2, 2), (4, 2), (5, 4), (6, 1)]);
Console.WriteLine(string.Join(" ", r.Select(p => $"{p.X},{p.Y}")));

// @mostrar
static long Cruz((long X, long Y) a, (long X, long Y) b, (long X, long Y) c) =>
    (b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X);

static List<(long X, long Y)> Media(IEnumerable<(long X, long Y)> orden)
{
    var m = new List<(long X, long Y)>();
    foreach (var p in orden)
    {
        while (m.Count > 1 && Cruz(m[^2], m[^1], p) <= 0) m.RemoveAt(m.Count - 1); // el último se quedaba hacia dentro
        m.Add(p);
    }
    m.RemoveAt(m.Count - 1); // la punta la pone la otra media
    return m;
}

static List<(long X, long Y)> Envolvente(IEnumerable<(long X, long Y)> puntos)
{
    var ps = puntos.Order().ToList(); // de izquierda a derecha
    if (ps.Count < 3) return ps;
    return [.. Media(ps), .. Media(Enumerable.Reverse(ps))]; // la de abajo y la de arriba
}
// @fin
