Console.WriteLine(MasCercanos([(1, 1), (8, 6), (3, 7), (7, 1), (4, 4), (5, 3), (9, 9)]));

// @mostrar
static long MasCercanos((long X, long Y)[] puntos) // conviene barajarlos antes
{
    long mejor = long.MaxValue;
    var rejilla = new Dictionary<(long, long), List<(long X, long Y)>>();
    long Indice(long v) => mejor == long.MaxValue ? 0 : (long)Math.Floor(v / Math.Sqrt(mejor)); // el lado es la mejor distancia
    void Mete((long X, long Y) p)
    {
        var llave = (Indice(p.X), Indice(p.Y));
        if (!rejilla.ContainsKey(llave)) rejilla[llave] = [];
        rejilla[llave].Add(p);
    }
    for (int i = 0; i < puntos.Length; i++)
    {
        var p = puntos[i];
        long cx = Indice(p.X), cy = Indice(p.Y), d = mejor;
        for (long x = cx - 1; x <= cx + 1; x++)
            for (long y = cy - 1; y <= cy + 1; y++)
                foreach (var q in rejilla.GetValueOrDefault((x, y), []))
                    d = Math.Min(d, (p.X - q.X) * (p.X - q.X) + (p.Y - q.Y) * (p.Y - q.Y));
        if (d == 0) return 0; // dos en el mismo sitio
        if (d < mejor) // mejora: rejilla nueva, más fina
        {
            mejor = d;
            rejilla.Clear();
            foreach (var q in puntos[..i]) Mete(q);
        }
        Mete(p);
    }
    return mejor;
}
// @fin
