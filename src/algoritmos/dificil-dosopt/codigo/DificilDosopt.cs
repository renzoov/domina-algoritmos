var ruta = ALaMasCercana([(4, 4), (9, 3), (5, 1), (0, 2), (3, 1), (6, 2), (6, 1), (5, 0)]);
Console.WriteLine($"{Largo(ruta)} {Largo(Mejora(ruta))}");

// @mostrar
static int Tramo((int X, int Y) p, (int X, int Y) q) => Math.Abs(p.X - q.X) + Math.Abs(p.Y - q.Y); // calles en cuadrícula

static int Largo((int, int)[] ruta) => // ida y vuelta
    ruta.Select((p, i) => Tramo(p, ruta[(i + 1) % ruta.Length])).Sum();

static (int, int)[] ALaMasCercana((int, int)[] paradas)
{
    var quedan = paradas.Skip(1).ToList();
    var ruta = new List<(int, int)> { paradas[0] };
    while (quedan.Count > 0)
    {
        var p = quedan.MinBy(q => Tramo(ruta[^1], q));
        quedan.Remove(p);
        ruta.Add(p);
    }
    return [.. ruta];
}

static (int, int)[] Mejora((int, int)[] ruta)
{
    bool sigue = true;
    while (sigue) // hasta que ningún cambio ayude
    {
        sigue = false;
        for (int i = 1; i < ruta.Length - 1; i++)
        {
            for (int j = i + 1; j < ruta.Length; j++)
            {
                var otra = ruta.ToArray();
                Array.Reverse(otra, i, j - i + 1); // un trozo, al revés
                if (Largo(otra) < Largo(ruta)) (ruta, sigue) = (otra, true);
            }
        }
    }
    return ruta;
}
// @fin
