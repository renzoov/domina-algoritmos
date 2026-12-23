var t = new ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6]);
Console.WriteLine(t.Suma(2, 6));
t.Cambia(4, 0);
Console.WriteLine(t.Suma(2, 6));

// @mostrar
class ArbolSuma
{
    readonly int n;
    readonly long[] t;

    public ArbolSuma(int[] xs)
    {
        n = xs.Length;
        t = new long[4 * n];
        Construye(xs, 1, 0, n - 1);
    }

    void Construye(int[] xs, int i, int x, int y) // el nodo i resume de x a y
    {
        if (x == y)
        {
            t[i] = xs[x];
            return;
        }
        int m = (x + y) / 2;
        Construye(xs, 2 * i, x, m);
        Construye(xs, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1];
    }

    public long Suma(int a, int b) => Pide(a, b, 1, 0, n - 1);

    long Pide(int a, int b, int i, int x, int y)
    {
        if (y < a || b < x) return 0; // fuera del todo
        if (a <= x && y <= b) return t[i]; // dentro del todo
        int m = (x + y) / 2; // a medias: bajar
        return Pide(a, b, 2 * i, x, m) + Pide(a, b, 2 * i + 1, m + 1, y);
    }

    public void Cambia(int p, int v) => Pon(p, v, 1, 0, n - 1);

    void Pon(int p, int v, int i, int x, int y)
    {
        if (x == y)
        {
            t[i] = v;
            return;
        }
        int m = (x + y) / 2;
        if (p <= m) Pon(p, v, 2 * i, x, m);
        else Pon(p, v, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1]; // rehacer al volver
    }
}
// @fin
