var r = Cercanos([(3, 3), (5, -1), (-2, 4), (1, 1), (0, -3)], 2);
Console.WriteLine(string.Join(" ", r.Order().Select(p => $"{p.X},{p.Y}")));

// @mostrar
static (int X, int Y)[] Cercanos((int X, int Y)[] puntos, int k)
{
    static int Lejos((int X, int Y) p) => p.X * p.X + p.Y * p.Y; // sin raíz: el orden es el mismo
    var ps = puntos.ToArray();
    int desde = 0, hasta = ps.Length - 1;
    while (desde < hasta)
    {
        int pivote = Lejos(ps[hasta]), corte = desde;
        for (int i = desde; i < hasta; i++) // los más cercanos que el pivote, delante
        {
            if (Lejos(ps[i]) >= pivote) continue;
            (ps[i], ps[corte]) = (ps[corte], ps[i]);
            corte++;
        }
        (ps[corte], ps[hasta]) = (ps[hasta], ps[corte]);
        if (corte == k) break; // delante quedan justo k
        if (corte < k) desde = corte + 1;
        else hasta = corte - 1;
    }
    return ps[..k];
}
// @fin
