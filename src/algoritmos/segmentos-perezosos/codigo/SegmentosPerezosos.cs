var t = new ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6]);
t.Agrega(0, 3, 10);
Console.WriteLine(t.Suma(2, 5));
t.Agrega(2, 7, 1);
Console.WriteLine(t.Suma(0, 7));

// @mostrar
class ArbolPerezoso
{
    readonly int n;
    readonly long[] t, pend; // sumas al día, y lo que falta pasar a los hijos

    public ArbolPerezoso(int[] xs)
    {
        n = xs.Length;
        t = new long[4 * n];
        pend = new long[4 * n];
        for (int p = 0; p < n; p++) Agrega(p, p, xs[p]);
    }

    void Aplica(int i, int largo, long d)
    {
        t[i] += d * largo;
        pend[i] += d;
    }

    void Baja(int i, int x, int m, int y) // repartir lo pendiente
    {
        Aplica(2 * i, m - x + 1, pend[i]);
        Aplica(2 * i + 1, y - m, pend[i]);
        pend[i] = 0;
    }

    public void Agrega(int a, int b, long d) => Pon(a, b, d, 1, 0, n - 1);

    void Pon(int a, int b, long d, int i, int x, int y)
    {
        if (y < a || b < x) return;
        if (a <= x && y <= b) // dentro del todo: apuntar y parar
        {
            Aplica(i, y - x + 1, d);
            return;
        }
        int m = (x + y) / 2;
        Baja(i, x, m, y);
        Pon(a, b, d, 2 * i, x, m);
        Pon(a, b, d, 2 * i + 1, m + 1, y);
        t[i] = t[2 * i] + t[2 * i + 1];
    }

    public long Suma(int a, int b) => Pide(a, b, 1, 0, n - 1);

    long Pide(int a, int b, int i, int x, int y)
    {
        if (y < a || b < x) return 0;
        if (a <= x && y <= b) return t[i];
        int m = (x + y) / 2;
        Baja(i, x, m, y); // antes de mirar a los hijos
        return Pide(a, b, 2 * i, x, m) + Pide(a, b, 2 * i + 1, m + 1, y);
    }
}
// @fin
