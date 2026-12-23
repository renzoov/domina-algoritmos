var f = new Fenwick([3, 1, 4, 1, 5, 9, 2, 6]);
Console.WriteLine(f.Primeros(6));
f.Agrega(3, 10);
Console.WriteLine(f.Primeros(6));
Console.WriteLine(f.Primeros(2));

// @mostrar
class Fenwick
{
    readonly long[] t;

    public Fenwick(int[] xs)
    {
        t = new long[xs.Length + 1]; // la casilla 0 no se usa
        for (int i = 0; i < xs.Length; i++) Agrega(i + 1, xs[i]);
    }

    public void Agrega(int i, long d) // posiciones desde 1
    {
        for (; i < t.Length; i += i & -i) t[i] += d; // el siguiente que contiene a i
    }

    public long Primeros(int i) // suma de los i primeros
    {
        long s = 0;
        for (; i > 0; i -= i & -i) s += t[i]; // quitar el último 1
        return s;
    }
}
// @fin
