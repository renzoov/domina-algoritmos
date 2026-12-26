Console.WriteLine($"{Giro((0, 0), (4, 1), (5, 4))} {Giro((0, 0), (4, 1), (6, 0))} {Giro((0, 0), (2, 1), (6, 3))}");

// @mostrar
static string Giro((long X, long Y) a, (long X, long Y) b, (long X, long Y) c)
{
    long cruz = (b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X);
    if (cruz > 0) return "izquierda";
    return cruz < 0 ? "derecha" : "recto";
}
// @fin
