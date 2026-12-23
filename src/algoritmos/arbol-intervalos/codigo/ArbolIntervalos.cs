var t = new ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);
Console.WriteLine(t.Chocan(6, 7));
Console.WriteLine(t.Chocan(4, 4));
Console.WriteLine(t.Chocan(13, 13));

// @mostrar
class ArbolIntervalos
{
    readonly int[][] c; // por inicio
    readonly int[] tope; // el final más tardío del subárbol

    public ArbolIntervalos(int[][] citas)
    {
        c = [.. citas.OrderBy(z => z[0])];
        tope = new int[c.Length];
        Prepara(0, c.Length - 1);
    }

    int Prepara(int x, int y) // la raíz del tramo es el medio
    {
        if (x > y) return int.MinValue;
        int m = (x + y) / 2;
        return tope[m] = Math.Max(c[m][1], Math.Max(Prepara(x, m - 1), Prepara(m + 1, y)));
    }

    public int Chocan(int a, int b) => Cuenta(a, b, 0, c.Length - 1);

    int Cuenta(int a, int b, int x, int y)
    {
        if (x > y) return 0;
        int m = (x + y) / 2;
        if (tope[m] < a) return 0; // aquí todo acaba antes
        int n = Cuenta(a, b, x, m - 1);
        if (c[m][0] <= b) // si no, a la derecha tampoco
        {
            if (c[m][1] >= a) n++;
            n += Cuenta(a, b, m + 1, y);
        }
        return n;
    }
}
// @fin
