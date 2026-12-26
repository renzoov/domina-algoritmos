string Di(bool v) => v ? "si" : "no";
Console.WriteLine($"{Di(SeCruzan((0, 0), (6, 4), (1, 4), (5, 0)))} {Di(SeCruzan((0, 0), (2, 4), (3, 0), (6, 1)))} {Di(SeCruzan((0, 0), (4, 2), (4, 2), (6, 0)))}");

// @mostrar
static int Lado((long X, long Y) a, (long X, long Y) b, (long X, long Y) c) => // 1 izquierda, -1 derecha
    Math.Sign((b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X));

static bool Dentro((long X, long Y) a, (long X, long Y) b, (long X, long Y) p) => // p ya está en la recta: ¿cae entre a y b?
    Math.Min(a.X, b.X) <= p.X && p.X <= Math.Max(a.X, b.X) &&
    Math.Min(a.Y, b.Y) <= p.Y && p.Y <= Math.Max(a.Y, b.Y);

static bool SeCruzan((long X, long Y) a, (long X, long Y) b, (long X, long Y) c, (long X, long Y) d)
{
    int l1 = Lado(a, b, c), l2 = Lado(a, b, d), l3 = Lado(c, d, a), l4 = Lado(c, d, b);
    if (l1 != l2 && l3 != l4) return true; // cada uno separa las puntas del otro
    return (l1 == 0 && Dentro(a, b, c)) || (l2 == 0 && Dentro(a, b, d))
        || (l3 == 0 && Dentro(c, d, a)) || (l4 == 0 && Dentro(c, d, b));
}
// @fin
