var t = new TablaDispersa([5, 2, 4, 7, 1, 3, 6]);
Console.WriteLine(t.Minimo(0, 3));
Console.WriteLine(t.Minimo(1, 6));
Console.WriteLine(t.Minimo(2, 3));

// @mostrar
class TablaDispersa
{
    readonly List<int[]> t; // t[k][i]: mínimo de 2^k desde i

    public TablaDispersa(int[] xs)
    {
        t = [xs];
        for (int w = 1; 2 * w <= xs.Length; w *= 2)
        {
            int[] u = t[^1], fila = new int[xs.Length - 2 * w + 1];
            for (int i = 0; i < fila.Length; i++) fila[i] = Math.Min(u[i], u[i + w]);
            t.Add(fila);
        }
    }

    public int Minimo(int a, int b)
    {
        int k = int.Log2(b - a + 1); // la mayor potencia que cabe
        return Math.Min(t[k][a], t[k][b - (1 << k) + 1]);
    }
}
// @fin
